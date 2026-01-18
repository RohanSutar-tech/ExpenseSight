const mongoose = require('mongoose');

/**
 * MonthlySummary Schema
 * Stores pre-computed analytics for each month
 * This is a CACHE - updated whenever expenses change
 * Separates computation from AI insight generation
 */
const monthlySummarySchema = new mongoose.Schema({
  year: {
    type: Number,
    required: true
  },
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  totalSpending: {
    type: Number,
    default: 0
  },
  categoryBreakdown: {
    Food: { type: Number, default: 0 },
    Travel: { type: Number, default: 0 },
    Rent: { type: Number, default: 0 },
    Shopping: { type: Number, default: 0 },
    Health: { type: Number, default: 0 },
    Other: { type: Number, default: 0 }
  },
  // Rule-based alerts (not AI-generated)
  budgetAlerts: [{
    category: String,
    spent: Number,
    limit: Number,
    percentUsed: Number
  }],
  expenseCount: {
    type: Number,
    default: 0
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound index for unique month-year combinations
monthlySummarySchema.index({ year: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('MonthlySummary', monthlySummarySchema);