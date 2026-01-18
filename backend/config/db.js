const mongoose = require('mongoose');

/**
 * MongoDB Connection Configuration
 * Uses Mongoose with error handling and connection event listeners
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // Removed deprecated options (no longer needed in Mongoose 6+)
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Connection event listeners for production monitoring
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected. Attempting to reconnect...');
    });

  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;