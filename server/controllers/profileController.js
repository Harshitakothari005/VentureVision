// controllers/profileController.js — Returns authenticated user's profile data

const User = require('../models/User');
const Idea = require('../models/Idea');

// ─── GET /api/profile ─────────────────────────────────────────────────────────

const getProfile = async (req, res) => {
  try {
    // req.user is attached by the protect middleware
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Count total ideas submitted by this user
    const totalIdeas = await Idea.countDocuments({ userId: req.user._id });

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      totalIdeas,
    });
  } catch (error) {
    console.error('Profile error:', error.message);
    res.status(500).json({ message: 'Could not fetch profile' });
  }
};

module.exports = { getProfile };
