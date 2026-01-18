const express = require('express');
const router = express.Router();
const MonthlySummary = require('../models/MonthlySummary');
const { generateInsights, getFallbackInsights } = require('../services/geminiService');
const { monthYearValidation, validate } = require('../middleware/validator');

/**
 * @route   POST /api/insights/generate
 * @desc    Generate AI insights from pre-computed analytics
 * @access  Public
 * 
 * IMPORTANT: This endpoint only generates natural language text.
 * It does NOT perform calculations or make decisions.
 * All data is computed by analyticsService before being sent to AI.
 */
router.post('/generate', async (req, res, next) => {
  try {
    const { year, month } = req.body;

    if (!year || !month) {
      return res.status(400).json({
        success: false,
        error: 'Year and month are required'
      });
    }

    // Get pre-computed summary
    const summary = await MonthlySummary.findOne({ 
      year: parseInt(year), 
      month: parseInt(month) 
    });

    if (!summary) {
      return res.status(404).json({
        success: false,
        error: 'No data available for this month. Add expenses first.'
      });
    }

    // Generate natural language insights using Gemini API
    try {
      const insights = await generateInsights(summary);
      
      res.json({
        success: true,
        data: {
          insights,
          generatedAt: new Date(),
          basedOn: {
            year: summary.year,
            month: summary.month,
            totalSpending: summary.totalSpending,
            expenseCount: summary.expenseCount
          }
        }
      });
    } catch (aiError) {
      // If AI fails, use fallback insights
      console.warn('AI generation failed, using fallback:', aiError.message);
      const fallbackInsights = getFallbackInsights(summary);
      
      res.json({
        success: true,
        data: {
          insights: fallbackInsights,
          generatedAt: new Date(),
          isFallback: true,
          basedOn: {
            year: summary.year,
            month: summary.month,
            totalSpending: summary.totalSpending,
            expenseCount: summary.expenseCount
          }
        }
      });
    }

  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/insights/monthly/:year/:month
 * @desc    Get AI insights for specific month
 * @access  Public
 */
router.get('/monthly/:year/:month', monthYearValidation, validate, async (req, res, next) => {
  try {
    const { year, month } = req.params;

    const summary = await MonthlySummary.findOne({ 
      year: parseInt(year), 
      month: parseInt(month) 
    });

    if (!summary) {
      return res.status(404).json({
        success: false,
        error: 'No data available for this month'
      });
    }

    try {
      const insights = await generateInsights(summary);
      
      res.json({
        success: true,
        data: {
          insights,
          generatedAt: new Date()
        }
      });
    } catch (aiError) {
      const fallbackInsights = getFallbackInsights(summary);
      res.json({
        success: true,
        data: {
          insights: fallbackInsights,
          generatedAt: new Date(),
          isFallback: true
        }
      });
    }

  } catch (error) {
    next(error);
  }
});

module.exports = router;