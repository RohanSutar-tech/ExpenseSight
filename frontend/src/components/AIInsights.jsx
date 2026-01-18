import { useState } from 'react';
import { BrainCog, RefreshCw } from 'lucide-react';
import { insightsAPI } from '../services/api';

export default function AIInsights({ year, month, onGenerate }) {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateInsights = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await insightsAPI.generate(year, month);
      setInsights(response.data.data);
      if (onGenerate) onGenerate(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate insights');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          < BrainCog className="text-purple-600" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">AI Insights</h2>
        </div>
        <button
          onClick={generateInsights}
          disabled={loading}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {insights ? (
        <div className="bg-white rounded-lg p-6 shadow-sm">
          {insights.isFallback && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-3 py-2 rounded mb-3 text-sm">
              ⚠️ AI service unavailable. Showing basic insights.
            </div>
          )}
          
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
              {insights.insights}
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Generated at {new Date(insights.generatedAt).toLocaleString('en-IN')}
            </p>
            {insights.basedOn && (
              <p className="text-xs text-gray-500 mt-1">
                Based on {insights.basedOn.expenseCount} expenses • 
                Total: ₹{insights.basedOn.totalSpending.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg p-8 shadow-sm text-center">
          <BrainCog className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-600 mb-4">
            Click "Generate" to get AI-powered insights about your spending patterns
          </p>
          <p className="text-sm text-gray-500">
            Our AI will analyze your expenses and provide personalized recommendations
          </p>
        </div>
      )}

      <div className="mt-4 bg-purple-100 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-800 font-medium mb-2">
          🤖 How AI Insights Work
        </p>
        <p className="text-xs text-purple-700">
          All financial calculations are done using deterministic rules. 
          The AI only generates natural language explanations and suggestions 
          based on your pre-computed analytics. No predictions or AI decisions are made.
        </p>
      </div>
    </div>
  );
}