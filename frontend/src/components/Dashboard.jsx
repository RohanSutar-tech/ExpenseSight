import { IndianRupee,  ChartColumnStacked, AlertCircle,  Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function Dashboard({ analytics }) {
  if (!analytics) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500">Loading analytics...</p>
      </div>
    );
  }

  const { summary } = analytics;

  const stats = [
    {
      label: 'Total Spending',
      value: formatCurrency(summary.totalSpending),
      icon: IndianRupee,
      color: 'bg-gray-100 text-blue-600'
    },
    {
      label: 'Total Expenses',
      value: summary.expenseCount,
      icon: Wallet,
      color: 'bg-gray-100 text-red-600'
    },
    {
      label: 'Budget Alerts',
      value: summary.budgetAlerts.length,
      icon: AlertCircle,
      color: 'bg-red-100 text-red-600'
    },
    {
      label: 'Categories Used',
      value: Object.values(summary.categoryBreakdown).filter(v => v > 0).length,
      icon: ChartColumnStacked,
      color: 'bg-gray-100 text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-orange-200 rounded-lg shadow-md px-6 py-4  ">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg mr-2 ${stat.color}`}>
                <stat.icon size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-800 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
              
            </div>
          </div>
        ))}
      </div>

      {/* Budget Alerts */}
      {summary.budgetAlerts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="text-red-600" size={20} />
            <h3 className="font-bold text-red-800">Budget Alerts</h3>
          </div>
          <div className="space-y-2">
            {summary.budgetAlerts.map((alert, index) => (
              <div key={index} className="bg-white p-3 rounded border border-red-200">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-800">{alert.category}</span>
                  <span className="text-sm text-red-600 font-bold">
                    {alert.percentUsed}% used
                  </span>
                </div>
                <div className="mt-1 text-sm text-gray-600">
                  {formatCurrency(alert.spent)} / {formatCurrency(alert.limit)}
                </div>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(alert.percentUsed, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}