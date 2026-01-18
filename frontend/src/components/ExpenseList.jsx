import { Trash2 } from 'lucide-react';
import { formatCurrency, formatDate, getCategoryColor } from '../utils/formatters';
import { expenseAPI } from '../services/api';

export default function ExpenseList({ expenses, onExpenseDeleted }) {
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this expense?')) return;

    try {
      await expenseAPI.delete(id);
      onExpenseDeleted();
    } catch (err) {
      alert('Failed to delete expense');
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Expenses</h2>
        <p className="text-gray-500 text-center py-8">No expenses yet. Add your first expense!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Expenses</h2>
      
      <div className="space-y-3">
        {expenses.map((expense) => (
          <div
            key={expense._id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getCategoryColor(expense.category) }}
                />
                <div>
                  <p className="font-medium text-gray-800">{expense.description}</p>
                  <p className="text-sm text-gray-500">
                    {expense.category} • {formatDate(expense.date)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <p className="font-bold text-lg text-gray-800">
                {formatCurrency(expense.amount)}
              </p>
              <button
                onClick={() => handleDelete(expense._id)}
                className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}