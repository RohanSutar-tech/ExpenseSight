import { useState, useEffect } from 'react';
// import { TrendingUp } from 'lucide-react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Dashboard from './components/Dashboard';
import CategoryChart from './components/CategoryChart';
import AiInsights from './components/AiInsights';
import { expenseAPI, analyticsAPI } from './services/api';
import { formatMonth } from './utils/formatters';
import FinSightLogo from './assets/FinSightLogo.png';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get current month and year
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  // Fetch data
  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch expenses and analytics in parallel
      const [expensesRes, analyticsRes] = await Promise.all([
        expenseAPI.getAll(),
        analyticsAPI.getCurrent()
      ]);

      setExpenses(expensesRes.data.data);
      setAnalytics(analyticsRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleExpenseAdded = () => {
    fetchData();
  };

  const handleExpenseDeleted = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-0">
            <img src={FinSightLogo} alt="FinSight Logo" className="h-20 w-20" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
               ExpenseSight
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Smart Expense Analyzer • {formatMonth(currentMonth, currentYear)}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1 space-y-6">
            <ExpenseForm onExpenseAdded={handleExpenseAdded} />
            <ExpenseList 
              expenses={expenses.slice(0, 5)} 
              onExpenseDeleted={handleExpenseDeleted} 
            />
          </div>

          {/* Right Column - Analytics */}
          <div className="lg:col-span-2 space-y-6">
            <Dashboard analytics={analytics} />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <CategoryChart analytics={analytics} />
              <AiInsights 
                year={currentYear} 
                month={currentMonth}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            Built with MERN Stack • Rule-Based Analytics + AI Insights
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;