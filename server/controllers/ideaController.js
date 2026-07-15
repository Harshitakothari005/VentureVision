// controllers/ideaController.js — CRUD + AI analysis for startup ideas

const Idea = require('../models/Idea');
const { analyzeStartupIdea } = require('../utils/geminiService');

// ─── POST /api/analyze ────────────────────────────────────────────────────────

const analyzeIdea = async (req, res) => {
  const { description } = req.body;

  if (!description || description.trim().length < 20) {
    return res.status(400).json({
      message: 'Please provide a detailed description (at least 20 characters)',
    });
  }

  try {
    // Send the idea to Gemini for analysis
    const aiResponse = await analyzeStartupIdea(description.trim());

    // Extract score — Gemini returns it as a string like "7.5", convert to number
    const score = parseFloat(aiResponse.score) || 0;

    // Save the idea and its analysis to MongoDB
    const idea = await Idea.create({
      userId: req.user._id,
      title: aiResponse.title || 'Untitled Idea',
      description: description.trim(),
      aiResponse,
      score,
    });

    res.status(201).json({
      message: 'Analysis complete!',
      idea,
    });
  } catch (error) {
    console.error('Analyze error:', error.message);

    const msg = error.message || '';

    // Gemini returned invalid JSON
    if (error instanceof SyntaxError) {
      return res.status(500).json({
        message: 'AI returned an unexpected response. Please try again.',
      });
    }

    // API key missing or invalid
    if (msg.includes('API_KEY') || msg.includes('API key')) {
      return res.status(500).json({
        message: 'Gemini API key is missing or invalid. Please check server/.env',
      });
    }

    // Free-tier quota exhausted (429)
    if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('quota')) {
      return res.status(429).json({
        message: 'Gemini API quota exceeded. Please wait a minute and try again, or upgrade your Google AI plan.',
      });
    }

    // Gemini service unavailable
    if (msg.includes('503') || msg.includes('UNAVAILABLE')) {
      return res.status(503).json({
        message: 'Gemini AI service is temporarily unavailable. Please try again in a moment.',
      });
    }

    res.status(500).json({ message: 'Analysis failed. Please try again.' });
  }
};

// ─── GET /api/ideas ───────────────────────────────────────────────────────────

const getUserIdeas = async (req, res) => {
  try {
    // Fetch all ideas for this user, newest first
    const ideas = await Idea.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('title description score createdAt'); // Only send needed fields for list view

    res.json(ideas);
  } catch (error) {
    console.error('Get ideas error:', error.message);
    res.status(500).json({ message: 'Could not fetch ideas' });
  }
};

// ─── GET /api/ideas/:id ───────────────────────────────────────────────────────

const getIdeaById = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Make sure this idea belongs to the logged-in user
    if (idea.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(idea);
  } catch (error) {
    console.error('Get idea error:', error.message);
    res.status(500).json({ message: 'Could not fetch idea' });
  }
};

// ─── DELETE /api/ideas/:id ────────────────────────────────────────────────────

const deleteIdea = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    // Make sure only the owner can delete
    if (idea.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await idea.deleteOne();

    res.json({ message: 'Idea deleted successfully' });
  } catch (error) {
    console.error('Delete idea error:', error.message);
    res.status(500).json({ message: 'Could not delete idea' });
  }
};

module.exports = { analyzeIdea, getUserIdeas, getIdeaById, deleteIdea };
