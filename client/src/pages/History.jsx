// src/pages/History.jsx — Browse, search, sort, and delete past analyses

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import DeleteModal from '../components/DeleteModal';
import { SkeletonGrid } from '../components/SkeletonCard';
import { ToastContainer, useToast } from '../components/Toast';
import { getUserIdeas, deleteIdea } from '../services/api';
import './History.css';

const History = () => {
  const navigate = useNavigate();
  const { toasts, addToast, removeToast } = useToast();

  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'oldest'
  const [deleteTarget, setDeleteTarget] = useState(null); // idea to delete
  const [deleting, setDeleting] = useState(false);

  // Fetch all ideas on mount
  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {
    try {
      const res = await getUserIdeas();
      setIdeas(res.data);
    } catch (err) {
      addToast('Failed to load history', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Filter by search
  const filtered = ideas.filter((idea) =>
    idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    idea.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
  });

  // Delete
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteIdea(deleteTarget._id);
      setIdeas((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      addToast('Analysis deleted successfully', 'success');
    } catch {
      addToast('Failed to delete. Please try again.', 'error');
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  // Score badge color
  const getScoreBadge = (score) => {
    if (score >= 7.5) return 'badge-success';
    if (score >= 5) return 'badge-warning';
    return 'badge-danger';
  };

  return (
    <div className="history-layout">
      <Navbar />
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {deleteTarget && (
        <DeleteModal
          title={deleteTarget.title}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}

      <main className="page-wrapper container">
        <div className="page-enter">
          {/* ── Header ── */}
          <div className="history-header">
            <div>
              <h1>Idea History</h1>
              <p>Browse and manage all your past startup analyses</p>
            </div>
            <Link to="/analyze" className="btn btn-accent">
              + New Analysis
            </Link>
          </div>

          {/* ── Search & Sort bar ── */}
          <div className="history-controls">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                id="history-search"
                className="form-input search-input"
                placeholder="Search by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button className="search-clear" onClick={() => setSearchQuery('')}>
                  ✕
                </button>
              )}
            </div>

            <div className="sort-tabs">
              <button
                className={`sort-tab ${sortOrder === 'newest' ? 'active' : ''}`}
                onClick={() => setSortOrder('newest')}
              >
                Newest First
              </button>
              <button
                className={`sort-tab ${sortOrder === 'oldest' ? 'active' : ''}`}
                onClick={() => setSortOrder('oldest')}
              >
                Oldest First
              </button>
            </div>
          </div>

          {/* ── Count info ── */}
          {!loading && (
            <p className="results-info">
              {sorted.length === 0
                ? searchQuery
                  ? 'No ideas match your search'
                  : 'No analyses yet'
                : `Showing ${sorted.length} of ${ideas.length} idea${ideas.length !== 1 ? 's' : ''}`}
            </p>
          )}

          {/* ── Ideas Grid ── */}
          {loading ? (
            <SkeletonGrid count={6} />
          ) : sorted.length === 0 ? (
            <div className="card">
              <div className="empty-state">
                <div className="empty-state-icon">
                  {searchQuery ? '🔍' : '💡'}
                </div>
                <h3>
                  {searchQuery ? 'No matching results' : 'No analyses yet'}
                </h3>
                <p>
                  {searchQuery
                    ? 'Try a different search term.'
                    : 'Submit your first startup idea to get started.'}
                </p>
                {!searchQuery && (
                  <Link to="/analyze" className="btn btn-primary">
                    Analyze Your First Idea
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div className="ideas-grid">
              {sorted.map((idea) => (
                <div className="idea-card card" key={idea._id}>
                  <div className="idea-card-header">
                    <span className={`badge ${getScoreBadge(idea.score)}`}>
                      {idea.score}/10
                    </span>
                    <span className="idea-date">
                      {new Date(idea.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <h3 className="idea-title">{idea.title}</h3>
                  <p className="idea-desc">{idea.description?.slice(0, 100)}...</p>

                  <div className="idea-card-actions">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => navigate(`/ideas/${idea._id}`)}
                    >
                      View Report
                    </button>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setDeleteTarget(idea)}
                      style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default History;
