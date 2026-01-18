const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const { calculateMonthlySummary } = require('../services/analyticsService');
const { expenseValidation, validate } = require('../middleware/validator');

/**
 * @route   POST /api/expenses
 * @desc    Create new expense
 * @access  Public
 */
router.post('/', expenseValidation, validate, async (req, res, next) => {
  try {
    const expense = await Expense.create(req.body);

    // Trigger analytics recalculation for the expense's month
    const expenseDate = new Date(expense.date);
    const year = expenseDate.getFullYear();
    const month = expenseDate.getMonth() + 1;
    await calculateMonthlySummary(year, month);

    res.status(201).json({
      success: true,
      data: expense
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/expenses
 * @desc    Get all expenses (sorted by date descending)
 * @access  Public
 */
router.get('/', async (req, res, next) => {
  try {
    const expenses = await Expense.find()
      .sort({ date: -1 })
      .limit(100); // Limit for performance

    res.json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/expenses/:id
 * @desc    Get single expense by ID
 * @access  Public
 */
router.get('/:id', async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'Expense not found'
      });
    }

    res.json({
      success: true,
      data: expense
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/expenses/:id
 * @desc    Update expense
 * @access  Public
 */
router.put('/:id', expenseValidation, validate, async (req, res, next) => {
  try {
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'Expense not found'
      });
    }

    // Recalculate analytics for the updated month
    const expenseDate = new Date(expense.date);
    const year = expenseDate.getFullYear();
    const month = expenseDate.getMonth() + 1;
    await calculateMonthlySummary(year, month);

    res.json({
      success: true,
      data: expense
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/expenses/:id
 * @desc    Delete expense
 * @access  Public
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'Expense not found'
      });
    }

    // Store date before deletion for analytics update
    const expenseDate = new Date(expense.date);
    const year = expenseDate.getFullYear();
    const month = expenseDate.getMonth() + 1;

    await expense.deleteOne();

    // Recalculate analytics after deletion
    await calculateMonthlySummary(year, month);

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;