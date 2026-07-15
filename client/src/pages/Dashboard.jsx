// src/pages/Dashboard.jsx

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getUserIdeas } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const res = await getUserIdeas();
        setIdeas(res.data);
      } catch (err) {
        console.error('Failed to load ideas:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchIdeas();
  }, []);

  // Get the most recent idea
  const recentIdea = ideas.length > 0 ? ideas[0] : null;

  // Get score label
  const getScoreLabel = (score) => {
    if (score >= 7.5) return { label: 'Strong', cls: 'score-strong' };
    if (score >= 5) return { label: 'Moderate', cls: 'score-moderate' };
    return { label: 'Weak', cls: 'score-weak' };
  };

  // Get time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="page-wrapper container">
        <div className="page-enter">
          {/* ── Welcome Header ── */}
          <div className="dashboard-welcome">
            <div>
              <p className="welcome-greeting">{getGreeting()} 👋</p>
              <h1 className="welcome-name">Welcome back, {user?.name?.split(' ')[0]}!</h1>
              <p className="welcome-sub">
                {ideas.length === 0
                  ? "Ready to validate your first startup idea?"
                  : `You have ${ideas.length} idea${ideas.length > 1 ? 's' : ''} in your portfolio.`}
              </p>
            </div>
            <Link to="/analyze" className="btn btn-accent btn-lg">
              + Analyze New Idea
            </Link>
          </div>

          {/* ── Stats Cards ── */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(31,58,95,0.08)', color: 'var(--primary)' }}>
                💡
              </div>
              <div>
                <p className="stat-card-value">{loading ? '—' : ideas.length}</p>
                <p className="stat-card-label">Total Ideas</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(76,154,138,0.1)', color: 'var(--secondary)' }}>
                ✅
              </div>
              <div>
                <p className="stat-card-value">{loading ? '—' : ideas.length}</p>
                <p className="stat-card-label">Analyses Complete</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(242,140,56,0.1)', color: 'var(--accent)' }}>
                ⭐
              </div>
              <div>
                <p className="stat-card-value">
                  {loading ? '—' : ideas.length > 0
                    ? (ideas.reduce((sum, i) => sum + (i.score || 0), 0) / ideas.length).toFixed(1)
                    : '—'}
                </p>
                <p className="stat-card-label">Avg. Score</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--info)' }}>
                🏆
              </div>
              <div>
                <p className="stat-card-value">
                  {loading ? '—' : ideas.length > 0
                    ? Math.max(...ideas.map((i) => i.score || 0)).toFixed(1)
                    : '—'}
                </p>
                <p className="stat-card-label">Best Score</p>
              </div>
            </div>
          </div>

          {/* ── Recent Analysis ── */}
          <div className="dashboard-sections">
            {/* Recent idea */}
            <div>
              <h2 className="section-heading">Recent Analysis</h2>

              {loading ? (
                <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
                  <div className="spinner" style={{ margin: '0 auto' }}></div>
                </div>
              ) : recentIdea ? (
                <div className="recent-idea-card card">
                  <div className="recent-idea-header">
                    <div>
                      <h3>{recentIdea.title}</h3>
                      <p className="recent-date">
                        {new Date(recentIdea.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="recent-score">
                      <div
                        className={`score-pill ${getScoreLabel(recentIdea.score).cls}`}
                      >
                        {recentIdea.score}/10
                      </div>
                      <span className="score-pill-label">
                        {getScoreLabel(recentIdea.score).label}
                      </span>
                    </div>
                  </div>
                  <p className="recent-desc">{recentIdea.description?.slice(0, 120)}...</p>
                  <div className="recent-actions">
                    <Link to={`/ideas/${recentIdea._id}`} className="btn btn-primary btn-sm">
                      View Full Report
                    </Link>
                    <Link to="/history" className="btn btn-outline btn-sm">
                      See All Ideas
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="card">
                  <div className="empty-state">
                    <div className="empty-state-icon">🚀</div>
                    <h3>No analyses yet</h3>
                    <p>Submit your first startup idea to get an AI-powered business analysis.</p>
                    <Link to="/analyze" className="btn btn-primary">
                      Analyze Your First Idea
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div>
              <h2 className="section-heading">Quick Actions</h2>
              <div className="quick-links">
                <Link to="/analyze" className="quick-link-card">
                  <span className="quick-link-icon">🤖</span>
                  <div>
                    <p className="quick-link-title">New Analysis</p>
                    <p className="quick-link-desc">Validate a startup idea</p>
                  </div>
                  <span className="quick-link-arrow">→</span>
                </Link>
                <Link to="/history" className="quick-link-card">
                  <span className="quick-link-icon">📁</span>
                  <div>
                    <p className="quick-link-title">History</p>
                    <p className="quick-link-desc">Browse past analyses</p>
                  </div>
                  <span className="quick-link-arrow">→</span>
                </Link>
                <Link to="/profile" className="quick-link-card">
                  <span className="quick-link-icon">👤</span>
                  <div>
                    <p className="quick-link-title">My Profile</p>
                    <p className="quick-link-desc">Account information</p>
                  </div>
                  <span className="quick-link-arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
