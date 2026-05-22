const mongoose = require('mongoose');

let isMockDB = false;

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
    // Set connection timeout short so fallback triggers quickly if Mongo is not running locally
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    isMockDB = false;
  } catch (error) {
    console.log(`MongoDB Connection Error: ${error.message}`);
    console.log('⚠️ WARNING: Could not connect to MongoDB. The server will run in In-Memory / Demo Mode!');
    isMockDB = true;
  }
};

const getDBMode = () => isMockDB;

module.exports = { connectDB, getDBMode };
