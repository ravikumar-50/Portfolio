const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mockStore = require('../config/mockStore');
const { getDBMode } = require('../config/db');

// @desc    Admin login
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Please provide username and password' });
  }

  try {
    let userFound = null;
    let isMatch = false;

    if (getDBMode()) {
      // Demo mode
      const mockAdmin = mockStore.getAdmin();
      if (username.toLowerCase() === mockAdmin.username.toLowerCase()) {
        userFound = { _id: "admin_demo", username: mockAdmin.username };
        // We use env variable or default admin123
        const targetPass = process.env.ADMIN_PASSWORD || 'admin123';
        isMatch = await bcrypt.compare(password, mockAdmin.passwordHash) || password === targetPass;
      }
    } else {
      // MongoDB Mode
      const user = await User.findOne({ username });
      if (user) {
        userFound = user;
        isMatch = await bcrypt.compare(password, user.password);
      }
    }

    if (userFound && isMatch) {
      const secret = process.env.JWT_SECRET || 'supersecretjwtkeyforraviportfolio';
      const token = jwt.sign(
        { id: userFound._id, username: userFound.username },
        secret,
        { expiresIn: '1d' }
      );

      return res.status(200).json({
        success: true,
        token,
        user: {
          id: userFound._id,
          username: userFound.username
        }
      });
    } else {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Server error during login authentication' });
  }
};

// @desc    Get currently logged in admin user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user
  });
};

module.exports = { login, getMe };
