// src/pages/IdeaDetail.jsx — View a single saved analysis

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AnalysisReport from '../components/AnalysisReport';
import DeleteModal from '../components/DeleteModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { ToastContainer, useToast } from '../components/Toast';
import { getIdeaById, deleteIdea } from '../services/api';
import './IdeaDetail.css';

const IdeaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, addToast, removeToast } = useToast();

  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        const res = await getIdeaById(id);
        setIdea(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load this analysis');
      } finally {
        setLoading(false);
      }
    };
    fetchIdea();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteIdea(id);
      addToast('Analysis deleted', 'success');
      setTimeout(() => navigate('/history'), 800);
    } catch {
      addToast('Failed to delete. Try again.', 'error');
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  return (
    <div className="detail-layout">
      <Navbar />
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {showDeleteModal && idea && (
        <DeleteModal
          title={idea.title}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
          loading={deleting}
        />
      )}

      <main className="page-wrapper container">
        {loading ? (
          <LoadingSpinner text="Loading analysis..." />
        ) : error ? (
          <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
            <p style={{ color: 'var(--danger)', marginBottom: '20px' }}>{error}</p>
            <Link to="/history" className="btn btn-primary">
              ← Back to History
            </Link>
          </div>
        ) : idea ? (
          <div className="page-enter">
            {/* ── Breadcrumb ── */}
            <div className="detail-breadcrumb">
              <Link to="/dashboard">Dashboard</Link>
              <span>›</span>
              <Link to="/history">History</Link>
              <span>›</span>
              <span>{idea.title}</span>
            </div>

            {/* ── Page Header ── */}
            <div className="detail-page-header">
              <div>
                <h1 className="detail-title">{idea.title}</h1>
                <p className="detail-meta">
                  Analyzed on{' '}
                  {new Date(idea.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <button
                className="btn btn-outline btn-sm"
                style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                onClick={() => setShowDeleteModal(true)}
              >
                🗑 Delete
              </button>
            </div>

            {/* ── Original Description ── */}
            <div className="card detail-desc-card">
              <h4 style={{ marginBottom: '10px', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Original Idea
              </h4>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>{idea.description}</p>
            </div>

            {/* ── Analysis Report ── */}
            <AnalysisReport data={idea.aiResponse} />
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default IdeaDetail;
