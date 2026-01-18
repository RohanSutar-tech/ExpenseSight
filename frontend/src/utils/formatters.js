/**
 * Utility functions for formatting data
 */

// Format currency in Indian Rupee format
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};

// Format date to readable string
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Format month name
export const formatMonth = (month, year) => {
  return new Date(year, month - 1).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long'
  });
};

// Get category color for charts
export const getCategoryColor = (category) => {
  const colors = {
    Food: '#f59e0b',
    Travel: '#3b82f6',
    Rent: '#8b5cf6',
    Shopping: '#ec4899',
    Health: '#10b981',
    Other: '#6b7280'
  };
  return colors[category] || '#6b7280';
};