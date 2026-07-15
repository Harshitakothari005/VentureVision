// models/Idea.js — Mongoose schema for storing startup idea analyses

const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema(
  {
    // Reference to the user who submitted this idea
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Short AI-generated title for the idea
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // The raw description the user typed in
    description: {
      type: String,
      required: true,
    },

    // Full structured JSON response from Gemini AI
    aiResponse: {
      type: Object,
      required: true,
    },

    // Overall score extracted from aiResponse for quick display (stored as number)
    score: {
      type: Number,
      min: 0,
      max: 10,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Idea', ideaSchema);
