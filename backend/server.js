const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const { connectDB, getDBMode } = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');
const messageRoutes = require('./routes/messageRoutes');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all cross-origins for local development / testing
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Root / Health check route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Kocherla Ravi Kumar Portfolio API is online!',
    environment: process.env.NODE_ENV || 'development',
    databaseMode: getDBMode() ? 'In-Memory / Demo Mode' : 'Connected to MongoDB Live'
  });
});

// Wire routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/messages', messageRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'A critical server error occurred!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Database Auto-seeding logic
const autoSeed = async () => {
  if (getDBMode()) return; // Skip if database is offline (in mock mode)
  
  try {
    const User = require('./models/User');
    const Skill = require('./models/Skill');
    const Project = require('./models/Project');
    const mockStore = require('./config/mockStore');

    const adminCount = await User.countDocuments();
    if (adminCount === 0) {
      console.log('🌱 Database is empty. Self-seeding admin dashboard user...');
      const adminPass = process.env.ADMIN_PASSWORD || 'admin123';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminPass, salt);
      await User.create({ username: 'admin', password: hashedPassword });
      console.log('✅ Admin user created.');
    }

    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      console.log('🌱 Skill list is empty. Self-seeding default skill lists...');
      const skillsToSeed = mockStore.getSkills().map(({ _id, ...rest }) => rest);
      await Skill.insertMany(skillsToSeed);
      console.log('✅ Skills seeded.');
    }

    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log('🌱 Projects are empty. Self-seeding default portfolio projects...');
      const projectsToSeed = mockStore.getProjects().map(({ _id, ...rest }) => rest);
      await Project.insertMany(projectsToSeed);
      console.log('✅ Projects seeded.');
    }
  } catch (seedError) {
    console.warn('⚠️ MongoDB auto-seed notice (non-fatal):', seedError.message);
  }
};

// Start Server
const PORT = process.env.PORT || 5000;
const startServer = async () => {
  await connectDB();
  await autoSeed();
  
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
    console.log(`👉 API Healthcheck available at http://localhost:${PORT}/`);
  });
};

startServer();
