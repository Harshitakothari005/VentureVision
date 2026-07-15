// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="logo-icon">VV</div>
          <div>
            <p className="footer-brand-name">VentureVision</p>
            <p className="footer-tagline">AI-powered startup validation</p>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/register">Get Started</Link>
          <Link to="/login">Login</Link>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} VentureVision. Built with ❤️ for entrepreneurs.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
