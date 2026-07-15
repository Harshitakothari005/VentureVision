// src/pages/NotFound.jsx — 404 page

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './NotFound.css';

const NotFound = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div className="not-found-layout">
      <Navbar />
      <div className="not-found-content page-enter">
        <div className="not-found-number">404</div>
        <h1>Page Not Found</h1>
        <p>
          Oops! The page you're looking for doesn't exist or has been moved.
          Don't let this stop your entrepreneurial journey!
        </p>
        <div className="not-found-actions">
          <Link
            to={isLoggedIn ? '/dashboard' : '/'}
            className="btn btn-primary btn-lg"
          >
            {isLoggedIn ? 'Go to Dashboard' : 'Go to Home'}
          </Link>
          {isLoggedIn && (
            <Link to="/analyze" className="btn btn-outline btn-lg">
              Analyze an Idea
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotFound;
