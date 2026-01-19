# Smart Expense Analyzer

A full-stack application that helps users track expenses, analyze spending patterns, and get AI-powered financial insights using Google Gemini API.

## Features

- **Expense Tracking**: Add, view, and manage expenses with categories (Food, Travel, Rent, Shopping, Health, Other)
- **Dashboard Analytics**: Visual overview of spending with category breakdowns
- **Category Charts**: Interactive charts showing expense distribution by category
- **Monthly Summary**: Automatic calculation of monthly spending totals
- **AI Insights**: Get AI-powered recommendations and analysis of your spending patterns using Google Gemini
- **Responsive UI**: Clean, modern interface built with React and Tailwind CSS

## Tech Stack

### Frontend
- **React 19**: UI library
- **Vite 6**: Build tool and dev server
- **Tailwind CSS 3**: Styling
- **Recharts 3**: Interactive charts
- **Axios**: HTTP client
- **Lucide React**: Icon library

### Backend
- **Node.js + Express 4**: REST API server
- **MongoDB + Mongoose 8**: Database
- **Google Generative AI (Gemini)**: AI-powered insights
- **Express Validator 7**: Request validation
- **CORS**: Cross-origin requests handling
- **Dotenv**: Environment configuration

## Project Structure

```
smart-expense-analyzer/
├── backend/                    # Node.js/Express API
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   ├── errorHandler.js    # Centralized error handling
│   │   └── validator.js       # Request validation
│   ├── models/
│   │   ├── Expense.js         # Expense schema
│   │   └── MonthlySummary.js  # Monthly aggregation
│   ├── routes/
│   │   ├── expenses.js        # CRUD endpoints
│   │   ├── analytics.js       # Analytics endpoints
│   │   └── insights.js        # AI insights endpoint
│   ├── services/
│   │   ├── analyticsService.js # Business logic
│   │   └── geminiService.js   # AI integration
│   └── server.js              # Entry point
│
└── frontend/                   # React/Vite application
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.jsx      # Main dashboard
    │   │   ├── ExpenseForm.jsx    # Add expense form
    │   │   ├── ExpenseList.jsx    # Expenses list
    │   │   ├── CategoryChart.jsx  # Category visualization
    │   │   └── AIInsights.jsx     # AI insights display
    │   ├── services/
    │   │   └── api.js             # API client
    │   ├── utils/
    │   │   └── formatters.js      # Helper functions
    │   ├── App.jsx                # Root component
    │   └── main.jsx               # Entry point
    └── vite.config.js             # Build config
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- Google Gemini API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
NODE_ENV=development
PORT=5000
```

4. Start the development server:
```bash
npm run dev
```

The backend API will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Expenses
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create new expense
- `DELETE /api/expenses/:id` - Delete expense

### Analytics
- `GET /api/analytics/current` - Get current month analytics
- `GET /api/analytics/:year/:month` - Get specific month analytics

### Insights
- `GET /api/insights/current` - Get AI insights for current month
- `GET /api/insights/:year/:month` - Get AI insights for specific month

## Database Schema

### Expense
```javascript
{
  amount: Number,           // Required, positive
  category: String,         // Food, Travel, Rent, Shopping, Health, Other
  description: String,      // Max 200 characters
  date: Date,              // Default: current date
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

### MonthlySummary
```javascript
{
  year: Number,
  month: Number,
  totalExpense: Number,
  byCategory: {
    Food: Number,
    Travel: Number,
    Rent: Number,
    Shopping: Number,
    Health: Number,
    Other: Number
  }
}
```

## Usage

1. **Add an Expense**: Click the expense form, enter amount, category, description, and date
2. **View Dashboard**: See your monthly spending overview and category breakdown
3. **Get AI Insights**: The AI analyzer provides personalized spending insights and recommendations
4. **View Analytics**: Check detailed category-wise expense charts

## Environment Variables

### Backend
- `MONGODB_URI` - MongoDB connection string
- `GEMINI_API_KEY` - Google Gemini API key
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)

## Scripts

### Backend
```bash
npm start      # Run production server
npm run dev    # Run with nodemon (auto-restart)
```

### Frontend
```bash
npm run dev     # Start dev server
npm run build   # Build for production
npm run preview # Preview production build
npm run lint    # Run ESLint
```

## Features Details

### AI-Powered Insights
The application uses Google Gemini API to analyze your spending patterns and provide:
- Spending trend analysis
- Category-wise recommendations
- Budget optimization suggestions
- Unusual expense alerts

### Data Validation
- All API requests are validated using express-validator
- Client-side form validation in React
- Database-level constraints on schema

### Error Handling
- Centralized error handling middleware
- User-friendly error messages
- Request validation with detailed feedback

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Author

Rohan Sutar


