const { body, param, validationResult } = require('express-validator');

/**
 * Validation Middleware using express-validator
 * Ensures data integrity before it reaches controllers
 */

// Expense validation rules
const expenseValidation = [
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  
  body('category')
    .isIn(['Food', 'Travel', 'Rent', 'Shopping', 'Health', 'Other'])
    .withMessage('Invalid category'),
  
  body('description')
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage('Description must be between 3 and 200 characters'),
  
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format')
];

// Month/Year parameter validation
const monthYearValidation = [
  param('year')
    .isInt({ min: 2000, max: 2100 })
    .withMessage('Invalid year'),
  
  param('month')
    .isInt({ min: 1, max: 12 })
    .withMessage('Month must be between 1 and 12')
];

// Validation result handler
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array().map(e => e.msg)
    });
  }
  next();
};

module.exports = {
  expenseValidation,
  monthYearValidation,
  validate
};