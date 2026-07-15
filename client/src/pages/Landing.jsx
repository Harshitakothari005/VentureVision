// src/pages/Landing.jsx — Public homepage

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Landing.css';

const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Analysis',
    desc: 'Leverage Google Gemini to get deep, structured insights on your startup idea within seconds.',
  },
  {
    icon: '⚡',
    title: 'SWOT Evaluation',
    desc: 'Automatically identify strengths, weaknesses, opportunities, and threats for your concept.',
  },
  {
    icon: '📊',
    title: 'Market Insights',
    desc: 'Get estimated market size, real competitor names, and positioning strategy advice.',
  },
  {
    icon: '💰',
    title: 'Revenue Models',
    desc: 'Discover multiple monetization strategies tailored specifically to your idea.',
  },
  {
    icon: '🚀',
    title: 'MVP Planning',
    desc: 'Receive a concrete list of core features to build your minimum viable product fast.',
  },
  {
    icon: '📁',
    title: 'History Tracking',
    desc: 'All your analyses are saved so you can revisit, compare, and share them anytime.',
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Computer Science Student, IIT Delhi',
    quote:
      'VentureVision helped me validate my edtech startup idea before I spent months building it. The SWOT analysis was surprisingly accurate!',
    avatar: 'P',
  },
  {
    name: 'Rahul Mehta',
    role: 'Aspiring Entrepreneur, Bangalore',
    quote:
      "I had 5 startup ideas but wasn't sure which to pursue. After running all of them through VentureVision, the scores made my decision obvious.",
    avatar: 'R',
  },
  {
    name: 'Ananya Gupta',
    role: 'MBA Student, IIM Ahmedabad',
    quote:
      'The competitor analysis and revenue model suggestions saved me hours of manual research. This is my go-to tool now.',
    avatar: 'A',
  },
];

const Landing = () => {
  return (
    <div className="landing">
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-tag">🎯 AI-Powered Business Validation</div>
          <h1 className="hero-headline">
            Turn Startup Ideas Into
            <br />
            <span className="hero-highlight">Actionable Business Insights</span>
          </h1>
          <p className="hero-subtitle">
            Validate your startup ideas with AI-powered market analysis, SWOT evaluation,
            competitor research, and MVP planning — all in under 30 seconds.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-accent btn-lg">
              Get Started Free →
            </Link>
            <a href="#features" className="btn btn-outline btn-lg">
              See How It Works
            </a>
          </div>

          {/* Stats bar */}
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">12+</span>
              <span className="stat-label">Analysis Sections</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">30s</span>
              <span className="stat-label">Average Time</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">Free</span>
              <span className="stat-label">No Credit Card</span>
            </div>
          </div>
        </div>

        {/* Decorative background shapes */}
        <div className="hero-bg-shape shape-1"></div>
        <div className="hero-bg-shape shape-2"></div>
      </section>

      {/* ── Features Section ── */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What You Get</span>
            <h2>Everything You Need to Validate Faster</h2>
            <p className="section-subtitle">
              Stop guessing. Get structured, data-driven analysis on every aspect of your startup idea.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Simple Process</span>
            <h2>Validate in 3 Simple Steps</h2>
          </div>

          <div className="steps-row">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Describe Your Idea</h3>
              <p>Write a detailed description of your startup idea in the analysis form.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h3>AI Analyzes It</h3>
              <p>Google Gemini processes your idea and generates a comprehensive business analysis.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Get Your Report</h3>
              <p>Review your full SWOT, market size, competitors, revenue models, and overall score.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What People Say</span>
            <h2>Loved by Students & Entrepreneurs</h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.avatar}</div>
                  <div>
                    <p className="testimonial-name">{t.name}</p>
                    <p className="testimonial-role">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready to Validate Your Idea?</h2>
          <p>
            Join thousands of entrepreneurs who use VentureVision to make smarter startup decisions.
          </p>
          <div className="cta-actions">
            <Link to="/register" className="btn btn-accent btn-lg">
              Start Analyzing Free
            </Link>
            <Link to="/login" className="btn btn-outline-white btn-lg">
              Login to Dashboard
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
