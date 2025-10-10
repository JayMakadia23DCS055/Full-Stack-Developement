const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authenticate = require('../middleware/auth');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(400).json({ message: 'Username already in use' });
    }

    const user = new User({ username, email, password });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    // Handle duplicate key error as fallback
    if (process.env.NODE_ENV !== 'production') {
      console.error('Register error:', error);
    }
    if (error && error.code === 11000) {
      const dupField = Object.keys(error.keyPattern || {})[0] || 'field';
      return res.status(400).json({ message: `${dupField} already in use` });
    }
    if (process.env.NODE_ENV === 'production') {
      return res.status(500).json({ message: 'Server error' });
    }
    return res.status(500).json({ message: error.message || 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      if (process.env.NODE_ENV === 'production') {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
      return res.status(400).json({ message: 'No user found with this email' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      if (process.env.NODE_ENV === 'production') {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
      return res.status(400).json({ message: 'Incorrect password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Protected route to get current user profile (excluding password)
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
