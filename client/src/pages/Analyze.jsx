// src/pages/Analyze.jsx — Submit a startup idea for AI analysis

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AnalysisReport from '../components/AnalysisReport';
import { ToastContainer, useToast } from '../components/Toast';
import { analyzeIdea } from '../services/api';
import './Analyze.css';

const MAX_CHARS = 2000;
const MIN_CHARS = 50;

const Analyze = () => {
  const navigate = useNavigate();
  const { toasts, addToast, removeToast } = useToast();

  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // holds the saved idea from API
  const [ideaId, setIdeaId] = useState(null);

  const charCount = description.length;
  const isValid = charCount >= MIN_CHARS && charCount <= MAX_CHARS;

  const handleAnalyze = async () => {
    if (!isValid) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await analyzeIdea(description);
      setResult(res.data.idea.aiResponse);
      setIdeaId(res.data.idea._id);
      addToast('Analysis complete! 🎉', 'success');

      // Scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      const msg = err.response?.data?.message || 'Analysis failed. Please try again.';
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setDescription('');
    setResult(null);
    setIdeaId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="analyze-layout">
      <Navbar />
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <main className="page-wrapper container">
        <div className="page-enter">
          {/* ── Page Header ── */}
          <div className="analyze-header">
            <div>
              <h1>Analyze Your Startup Idea</h1>
              <p>
                Describe your startup idea in detail. The more context you provide,
                the more accurate and useful the AI analysis will be.
              </p>
            </div>
          </div>

          {/* ── Input Section ── */}
          {!result && (
            <div className="analyze-form-card card">
              <div className="analyze-tips">
                <h4>💡 Tips for a Better Analysis</h4>
                <ul>
                  <li>Mention the problem you're solving</li>
                  <li>Describe your target audience</li>
                  <li>Include your unique approach or differentiator</li>
                  <li>Mention any initial business model ideas</li>
                </ul>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <div className="textarea-label-row">
                  <label className="form-label" htmlFor="idea-input">
                    Your Startup Idea
                  </label>
                  <span className={`char-counter ${charCount > MAX_CHARS ? 'over-limit' : charCount >= MIN_CHARS ? 'valid' : ''}`}>
                    {charCount}/{MAX_CHARS}
                  </span>
                </div>

                <textarea
                  id="idea-input"
                  className="form-textarea analyze-textarea"
                  placeholder="Describe your startup idea in detail...

Example: 'I want to create an AI-powered food recommendation app for college students. The app would learn students' dietary preferences, budget constraints, and location to suggest nearby affordable meals. Unlike existing food delivery apps, we focus specifically on the student market with features like meal planning, nutrition tracking, and group order splitting.'"
                  value={description}
                  onChange={(e) => setDescription(e.target.value.slice(0, MAX_CHARS))}
                  disabled={loading}
                />

                {charCount < MIN_CHARS && charCount > 0 && (
                  <p className="form-error">
                    Please describe your idea in at least {MIN_CHARS - charCount} more characters.
                  </p>
                )}
              </div>

              <div className="analyze-actions">
                <button
                  className="btn btn-accent btn-lg"
                  onClick={handleAnalyze}
                  disabled={!isValid || loading}
                  id="analyze-btn"
                >
                  {loading ? (
                    <>
                      <span className="btn-spinner"></span>
                      Analyzing with AI...
                    </>
                  ) : (
                    '🤖 Analyze Idea'
                  )}
                </button>

                {description.length > 0 && !loading && (
                  <button
                    className="btn btn-outline"
                    onClick={() => setDescription('')}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Loading state message */}
              {loading && (
                <div className="analyze-loading-info">
                  <div className="loading-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <p>
                    Gemini AI is analyzing your idea... This usually takes 10–20 seconds.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ── Results Section ── */}
          {result && (
            <div id="results-section">
              <div className="results-header">
                <h2>Analysis Results</h2>
                <div className="results-header-actions">
                  {ideaId && (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => navigate(`/ideas/${ideaId}`)}
                    >
                      View Saved Report
                    </button>
                  )}
                  <button className="btn btn-primary btn-sm" onClick={handleReset}>
                    + Analyze Another Idea
                  </button>
                </div>
              </div>

              <AnalysisReport data={result} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Analyze;
