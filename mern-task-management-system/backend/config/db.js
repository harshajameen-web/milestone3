const mongoose = require('mongoose');

// Reads MONGODB_URI (or MONGO_URI). Falls back to local MongoDB so it connects automatically in development.
const DEFAULT_URI = 'mongodb://127.0.0.1:27017/task_management';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI || DEFAULT_URI;
  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    console.error('Is MongoDB running? Start the MongoDB service, or set an Atlas URI in .env');
    process.exit(1);
  }
};

module.exports = connectDB;
