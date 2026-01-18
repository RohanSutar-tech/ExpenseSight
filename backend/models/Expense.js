const mongoose = require('mongoose');

/**
 * Expense Schema
 * Stores individual expense transactions
 * All fields are required for data integrity
 */
const expenseSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0, 'Amount must be positive']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['Food', 'Travel', 'Rent', 'Shopping', 'Health', 'Other'],
      message: '{VALUE} is not a valid category'
    }
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [200, 'Description cannot exceed 200 characters']
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
    default: Date.now
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Index for faster queries by date and category
expenseSchema.index({ date: -1 });
expenseSchema.index({ category: 1 });

// Virtual to get month and year from date
expenseSchema.virtual('monthYear').get(function() {
  const date = new Date(this.date);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
});

module.exports = mongoose.model('Expense', expenseSchema);