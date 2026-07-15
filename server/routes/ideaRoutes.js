// routes/ideaRoutes.js

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  analyzeIdea,
  getUserIdeas,
  getIdeaById,
  deleteIdea,
} = require('../controllers/ideaController');

// All idea routes require authentication
router.post('/analyze', protect, analyzeIdea);
router.get('/', protect, getUserIdeas);
router.get('/:id', protect, getIdeaById);
router.delete('/:id', protect, deleteIdea);

module.exports = router;
