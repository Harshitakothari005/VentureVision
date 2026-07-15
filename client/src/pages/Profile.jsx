// src/pages/Profile.jsx — User profile page

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { getUserProfile } from '../services/api';
import './Profile.css';

const Profile = () => {
  const { logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getUserProfile();
        setProfile(res.data);
      } catch (err) {
        setError('Could not load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="profile-layout">
      <Navbar />

      <main className="page-wrapper container">
        <div className="page-enter" style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h1 style={{ marginBottom: '8px' }}>My Profile</h1>
          <p style={{ marginBottom: '32px' }}>Your account information and statistics</p>

          {loading ? (
            <LoadingSpinner text="Loading profile..." />
          ) : error ? (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: 'var(--danger)' }}>{error}</p>
            </div>
          ) : profile ? (
            <>
              {/* ── User Info Card ── */}
              <div className="card profile-card">
                <div className="profile-avatar-section">
                  <div className="profile-avatar">
                    {profile.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="profile-name">{profile.name}</h2>
                    <p className="profile-email">{profile.email}</p>
                  </div>
                </div>

                <div className="divider"></div>

                {/* Stats */}
                <div className="profile-stats">
                  <div className="profile-stat">
                    <span className="profile-stat-value">{profile.totalIdeas}</span>
                    <span className="profile-stat-label">Total Analyses</span>
                  </div>
                  <div className="profile-stat-divider"></div>
                  <div className="profile-stat">
                    <span className="profile-stat-value">{profile.totalIdeas}</span>
                    <span className="profile-stat-label">Ideas Saved</span>
                  </div>
                  <div className="profile-stat-divider"></div>
                  <div className="profile-stat">
                    <span className="profile-stat-value">
                      {profile.createdAt
                        ? Math.floor((Date.now() - new Date(profile.createdAt)) / (1000 * 60 * 60 * 24))
                        : 0}
                    </span>
                    <span className="profile-stat-label">Days Active</span>
                  </div>
                </div>

                <div className="divider"></div>

                {/* Details */}
                <div className="profile-details">
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">Full Name</span>
                    <span className="profile-detail-value">{profile.name}</span>
                  </div>
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">Email Address</span>
                    <span className="profile-detail-value">{profile.email}</span>
                  </div>
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">Member Since</span>
                    <span className="profile-detail-value">{formatDate(profile.createdAt)}</span>
                  </div>
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">Account Status</span>
                    <span className="badge badge-success">Active</span>
                  </div>
                </div>
              </div>

              {/* ── Actions Card ── */}
              <div className="card profile-actions-card">
                <h3 style={{ marginBottom: '16px' }}>Quick Actions</h3>
                <div className="profile-action-buttons">
                  <Link to="/analyze" className="btn btn-primary">
                    🤖 New Analysis
                  </Link>
                  <Link to="/history" className="btn btn-outline">
                    📁 View History
                  </Link>
                  <button className="btn btn-outline" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={logout}>
                    🚪 Logout
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
};

export default Profile;
