const express = require('express');
const router = express.Router();
const MonthlySummary = require('../models/MonthlySummary');
const { 
  calculateMonthlySummary, 
  getTopCategories, 
  calculateSavingsPotential,
  BUDGET_LIMITS 
} = require('../services/analyticsService');
const { monthYearValidation, validate } = require('../middleware/validator');

/**
 * @route   GET /api/analytics/monthly/:year/:month
 * @desc    Get computed monthly summary (rule-based analytics)
 * @access  Public
 */
router.get('/monthly/:year/:month', monthYearValidation, validate, async (req, res, next) => {
  try {
    const { year, month } = req.params;

    // Try to get cached summary first
    let summary = await MonthlySummary.findOne({ 
      year: parseInt(year), 
      month: parseInt(month) 
    });

    // If not cached, calculate and cache it
    if (!summary) {
      summary = await calculateMonthlySummary(parseInt(year), parseInt(month));
    }

    // Add additional computed data
    const topCategories = getTopCategories(summary.categoryBreakdown);
    const savingsPotential = calculateSavingsPotential(summary.categoryBreakdown);

    res.json({
      success: true,
      data: {
        summary,
        topCategories,
        savingsPotential
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/analytics/current
 * @desc    Get current month's analytics
 * @access  Public
 */
router.get('/current', async (req, res, next) => {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    let summary = await MonthlySummary.findOne({ year, month });

    if (!summary) {
      summary = await calculateMonthlySummary(year, month);
    }

    const topCategories = getTopCategories(summary.categoryBreakdown);
    const savingsPotential = calculateSavingsPotential(summary.categoryBreakdown);

    res.json({
      success: true,
      data: {
        summary,
        topCategories,
        savingsPotential
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/analytics/budgets
 * @desc    Get budget limits (configuration)
 * @access  Public
 */
router.get('/budgets', (req, res) => {
  res.json({
    success: true,
    data: BUDGET_LIMITS
  });
});

module.exports = router;