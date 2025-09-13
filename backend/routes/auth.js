const express = require('express');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Register user
router.post('/register', async (req, res) => {
  try {
    const { regNo, name, email, password, role, department, year } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ 
      $or: [{ regNo: regNo.toUpperCase() }, { email: email.toLowerCase() }] 
    });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this registration number or email'
      });
    }

    // Create new user
    const user = await User.create({
      regNo: regNo.toUpperCase(),
      name,
      email: email.toLowerCase(),
      password,
      role: role || 'student',
      department,
      year
    });

    if (user) {
      const token = generateToken(user._id);
      
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          token,
          user: {
            id: user._id,
            regNo: user.regNo,
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department,
            year: user.year
          }
        }
      });
    }
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { regNo, password } = req.body;

    if (!regNo || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide registration number and password'
      });
    }

    // Find user by regNo
    const user = await User.findOne({ regNo: regNo.toUpperCase() });

    if (user && (await user.comparePassword(password))) {
      const token = generateToken(user._id);
      
      res.json({
        success: true,
        message: 'Login successful',
        data: {
          token,
          user: {
            id: user._id,
            regNo: user.regNo,
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department,
            year: user.year
          }
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid registration number or password'
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// Get current user
router.get('/me', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        user: req.user
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;