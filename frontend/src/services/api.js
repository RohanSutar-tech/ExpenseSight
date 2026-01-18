import axios from 'axios';

// Configure axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Expense API calls
export const expenseAPI = {
  getAll: () => api.get('/expenses'),
  getById: (id) => api.get(`/expenses/${id}`),
  create: (data) => api.post('/expenses', data),
  update: (id, data) => api.put(`/expenses/${id}`, data),
  delete: (id) => api.delete(`/expenses/${id}`)
};

// Analytics API calls
export const analyticsAPI = {
  getCurrent: () => api.get('/analytics/current'),
  getMonthly: (year, month) => api.get(`/analytics/monthly/${year}/${month}`),
  getBudgets: () => api.get('/analytics/budgets')
};

// AI Insights API calls
export const insightsAPI = {
  generate: (year, month) => api.post('/insights/generate', { year, month }),
  getMonthly: (year, month) => api.get(`/insights/monthly/${year}/${month}`)
};

export default api;