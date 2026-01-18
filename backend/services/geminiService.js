const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini AI
const ai = new  GoogleGenAI(process.env.GEMINI_API_KEY);

/**
 * CRITICAL: This service ONLY generates natural language text
 * It does NOT make decisions, predictions, or calculations
 * All data passed to it is already computed by analyticsService.js
 */

/**
 * Generate AI Insights from Pre-Computed Data
 * @param {Object} summary - MonthlySummary object with computed values
 * @returns {String} Natural language insights
 */

const generateInsights = async (summary) => {
  try {
    const prompt = buildPrompt(summary);

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    return response.text;

  } catch (error) {
    console.error("Gemini API Error:", error.message);
    throw new Error("Failed to generate AI insights");
  }
};


/**
 * Build Structured Prompt
 * Converts computed analytics into a text prompt
 * AI cannot modify these facts - only explain them
 */
const buildPrompt = (summary) => {
  const { year, month, totalSpending, categoryBreakdown, budgetAlerts, expenseCount } = summary;

  // Sort categories by spending
  const sortedCategories = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1])
    .filter(([_, amount]) => amount > 0);

  const topCategory = sortedCategories[0];
  const monthName = new Date(year, month - 1).toLocaleString('default', { month: 'long' });

  // Construct prompt with ONLY computed facts
  let prompt = `You are a financial advisor analyzing expense data. Based on the following VERIFIED data, provide insights in a friendly, conversational tone.

VERIFIED EXPENSE DATA FOR ${monthName} ${year}:
- Total Spending: ₹${totalSpending.toFixed(2)}
- Number of Transactions: ${expenseCount}

CATEGORY BREAKDOWN:
${sortedCategories.map(([cat, amt]) => `- ${cat}: ₹${amt.toFixed(2)}`).join('\n')}

${budgetAlerts.length > 0 ? `
BUDGET ALERTS:
${budgetAlerts.map(alert => 
  `- ${alert.category}: ₹${alert.spent.toFixed(2)} / ₹${alert.limit} (${alert.percentUsed}% used)`
).join('\n')}
` : 'No budget alerts this month.'}

INSTRUCTIONS:
1. Summarize the spending behavior in 2-3 sentences
2. Highlight the top spending category${topCategory ? ` (${topCategory[0]})` : ''}
3. If there are budget alerts, mention them
4. Provide 2-3 practical cost-saving tips specific to the spending pattern
5. Keep tone encouraging and actionable
6. Use rupee symbol (₹) for all amounts

DO NOT:
- Make predictions about future spending
- Invent data not provided above
- Use percentages or calculations beyond what's given

Write in a conversational, helpful tone as if speaking to a friend.`;

  return prompt;
};

/**
 * Fallback Insights (if API fails)
 * Returns generic but accurate insights based on computed data
 */
const getFallbackInsights = (summary) => {
  const { totalSpending, categoryBreakdown, budgetAlerts } = summary;
  
  const topCategory = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1])[0];

  let insights = `Your total spending this month is ₹${totalSpending.toFixed(2)}. `;
  
  if (topCategory && topCategory[1] > 0) {
    insights += `Your highest expense category is ${topCategory[0]} at ₹${topCategory[1].toFixed(2)}. `;
  }

  if (budgetAlerts.length > 0) {
    insights += `You have ${budgetAlerts.length} budget alert(s). `;
    insights += `Consider reducing spending in ${budgetAlerts[0].category}. `;
  }

  insights += `Review your recurring expenses and look for subscription services you may not be using.`;

  return insights;
};

module.exports = {
  generateInsights,
  getFallbackInsights
};