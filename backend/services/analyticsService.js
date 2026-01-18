const Expense = require('../models/Expense');
const MonthlySummary = require('../models/MonthlySummary');

/**
 * BUDGET LIMITS - Hardcoded Rule-Based Thresholds
 * In production, these could be user-configurable
 */
const BUDGET_LIMITS = {
  Food: 15000,
  Travel: 10000,
  Rent: 25000,
  Shopping: 8000,
  Health: 7000,
  Other: 5000
};

/**
 * Calculate Monthly Summary
 * Pure deterministic function - NO AI/ML involved
 * Uses MongoDB aggregation pipeline for efficiency
 */
const calculateMonthlySummary = async (year, month) => {
  try {
    // Get start and end dates for the month
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);

    // Aggregate expenses by category
    const categoryAggregation = await Expense.aggregate([
      {
        $match: {
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);

    // Initialize category breakdown
    const categoryBreakdown = {
      Food: 0,
      Travel: 0,
      Rent: 0,
      Shopping: 0,
      Health: 0,
      Other: 0
    };

    let totalSpending = 0;
    let expenseCount = 0;

    // Populate category breakdown
    categoryAggregation.forEach(item => {
      categoryBreakdown[item._id] = item.total;
      totalSpending += item.total;
      expenseCount += item.count;
    });

    // Generate budget alerts using deterministic rules
    const budgetAlerts = [];
    Object.keys(BUDGET_LIMITS).forEach(category => {
      const spent = categoryBreakdown[category];
      const limit = BUDGET_LIMITS[category];
      const percentUsed = (spent / limit) * 100;

      // Alert if spending exceeds 80% of budget
      if (percentUsed >= 80) {
        budgetAlerts.push({
          category,
          spent,
          limit,
          percentUsed: Math.round(percentUsed)
        });
      }
    });

    // Upsert monthly summary (update if exists, create if not)
    const summary = await MonthlySummary.findOneAndUpdate(
      { year, month },
      {
        year,
        month,
        totalSpending,
        categoryBreakdown,
        budgetAlerts,
        expenseCount,
        lastUpdated: new Date()
      },
      { upsert: true, new: true }
    );

    return summary;

  } catch (error) {
    throw new Error(`Analytics calculation failed: ${error.message}`);
  }
};

/**
 * Get Top Spending Categories
 * Returns sorted list of categories by spending amount
 */
const getTopCategories = (categoryBreakdown) => {
  return Object.entries(categoryBreakdown)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .filter(item => item.amount > 0);
};

/**
 * Calculate Savings Potential (Rule-Based)
 * Identifies categories where spending can be reduced
 */
const calculateSavingsPotential = (categoryBreakdown) => {
  const recommendations = [];

  Object.keys(BUDGET_LIMITS).forEach(category => {
    const spent = categoryBreakdown[category];
    const limit = BUDGET_LIMITS[category];
    const excess = spent - limit;

    if (excess > 0) {
      recommendations.push({
        category,
        excessAmount: excess,
        suggestion: `Reduce ${category} spending by ₹${excess.toFixed(2)}`
      });
    }
  });

  return recommendations;
};

module.exports = {
  calculateMonthlySummary,
  getTopCategories,
  calculateSavingsPotential,
  BUDGET_LIMITS
};