require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');

// For Vercel serverless deployment
if (process.env.VERCEL) {
  // Connect to DB once for serverless
  let cachedDb = null;
  
  const connectToDatabase = async () => {
    if (cachedDb) {
      return cachedDb;
    }
    await connectDB();
    cachedDb = true;
    return cachedDb;
  };
  
  // Export for Vercel
  module.exports = async (req, res) => {
    await connectToDatabase();
    return app(req, res);
  };
} else {
  // For local development
  process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION! Shutting down...');
    console.error(err.name, err.message);
    process.exit(1);
  });

  connectDB();
  const PORT = process.env.PORT || 5000;
  const HOST = process.env.HOST || 'localhost';
  const server = app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`Port: ${PORT}`);
    console.log(`API Base URL: http://${HOST}:${PORT}/api/v1`);
    console.log(`Documentation: http://${HOST}:${PORT}/api-docs`);
  });

  process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION! Shutting down...');
    console.error(err.name, err.message);
    server.close(() => {
      process.exit(1);
    });
  });

  process.on('SIGTERM', () => {
    console.log('SIGTERM RECEIVED. Shutting down gracefully');
    server.close(() => {
      console.log('Process terminated!');
    });
  });
}
