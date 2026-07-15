// src/components/AnalysisReport.jsx
// Renders the full Gemini AI analysis as beautiful structured cards

import React, { useRef } from 'react';
import './AnalysisReport.css';

// Helper to get badge class based on recommendation string
const getRecommendationClass = (rec = '') => {
  const r = rec.toLowerCase();
  if (r.includes('build')) return 'badge-success';
  if (r.includes('improvement')) return 'badge-warning';
  if (r.includes('risk')) return 'badge-danger';
  return 'badge-primary';
};

// Helper to get score color
const getScoreColor = (score) => {
  if (score >= 7.5) return '#22C55E';
  if (score >= 5) return '#F59E0B';
  return '#EF4444';
};

// Helper to get difficulty badge class
const getDifficultyClass = (diff = '') => {
  const d = diff.toLowerCase();
  if (d === 'easy') return 'badge-success';
  if (d === 'medium') return 'badge-secondary';
  if (d === 'hard') return 'badge-warning';
  return 'badge-danger';
};

/**
 * A single list item rendered as a bullet point chip
 */
const ListItem = ({ text }) => (
  <div className="list-item">
    <span className="list-bullet">→</span>
    <span>{text}</span>
  </div>
);

/**
 * A card section with a colored left border
 */
const ReportSection = ({ title, color, children }) => (
  <div className="report-section" style={{ borderLeftColor: color }}>
    <h4 className="section-title" style={{ color }}>
      {title}
    </h4>
    {children}
  </div>
);

/**
 * Main AnalysisReport component
 * @param {Object} data - The parsed aiResponse object from Gemini
 */
const AnalysisReport = ({ data }) => {
  const reportRef = useRef(null);

  if (!data) return null;

  const score = parseFloat(data.score) || 0;
  const scoreColor = getScoreColor(score);

  // ─── Copy Report as Text ─────────────────────────────────────
  const handleCopy = () => {
    const text = `
VentureVision Analysis Report
==============================
Title: ${data.title}
Score: ${data.score}/10
Recommendation: ${data.recommendation}

Summary:
${data.summary}

Problem Statement:
${data.problemStatement}

Target Audience:
${data.targetAudience}

Market Size:
${data.marketSize}

Competitors:
${(data.competitors || []).join('\n')}

SWOT Analysis:
Strengths: ${(data.swot?.strengths || []).join(', ')}
Weaknesses: ${(data.swot?.weaknesses || []).join(', ')}
Opportunities: ${(data.swot?.opportunities || []).join(', ')}
Threats: ${(data.swot?.threats || []).join(', ')}

Revenue Models:
${(data.revenueModels || []).join('\n')}

Potential Risks:
${(data.risks || []).join('\n')}

MVP Features:
${(data.mvpFeatures || []).join('\n')}

Future Enhancements:
${(data.futureEnhancements || []).join('\n')}

Launch Difficulty: ${data.difficulty}
    `.trim();

    navigator.clipboard.writeText(text);
  };

  // ─── Download as PDF ─────────────────────────────────────────
  const handleDownloadPDF = async () => {
    try {
      // Dynamically import to reduce initial bundle size
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#F7F7F5',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`${data.title || 'analysis'}.pdf`);
    } catch (err) {
      console.error('PDF error:', err);
      alert('Could not generate PDF. Please try again.');
    }
  };

  return (
    <div className="analysis-report page-enter">
      {/* ── Report Action Buttons ── */}
      <div className="report-actions">
        <button className="btn btn-outline btn-sm" onClick={handleCopy} title="Copy report text">
          📋 Copy Report
        </button>
        <button
          className="btn btn-secondary btn-sm"
          onClick={handleDownloadPDF}
          title="Download as PDF"
        >
          ⬇ Download PDF
        </button>
      </div>

      <div ref={reportRef}>
        {/* ── Header: Title + Score + Recommendation ── */}
        <div className="report-header card">
          <div className="report-header-left">
            <h2 className="report-title">{data.title}</h2>
            <div className="report-badges">
              <span className={`badge ${getRecommendationClass(data.recommendation)}`}>
                {data.recommendation}
              </span>
              <span className={`badge ${getDifficultyClass(data.difficulty)}`}>
                {data.difficulty} Difficulty
              </span>
            </div>
          </div>
          <div className="score-ring-wrapper">
            <div
              className="score-circle"
              style={{ background: `linear-gradient(135deg, ${scoreColor}, ${scoreColor}99)` }}
            >
              {score}
              <span>/10</span>
            </div>
            <p className="score-label">Overall Score</p>
          </div>
        </div>

        {/* ── Summary ── */}
        <div className="card report-card">
          <ReportSection title="📋 Executive Summary" color="var(--primary)">
            <p className="report-text">{data.summary}</p>
          </ReportSection>

          <div className="divider"></div>

          <div className="report-two-col">
            <ReportSection title="🎯 Problem Statement" color="var(--secondary)">
              <p className="report-text">{data.problemStatement}</p>
            </ReportSection>
            <ReportSection title="👥 Target Audience" color="var(--accent)">
              <p className="report-text">{data.targetAudience}</p>
            </ReportSection>
          </div>

          <div className="divider"></div>

          <ReportSection title="📊 Market Size" color="var(--primary)">
            <p className="report-text">{data.marketSize}</p>
          </ReportSection>
        </div>

        {/* ── Competitors ── */}
        <div className="card report-card">
          <ReportSection title="🏆 Competitor Analysis" color="var(--primary)">
            <div className="report-list">
              {(data.competitors || []).map((item, i) => (
                <ListItem key={i} text={item} />
              ))}
            </div>
          </ReportSection>
        </div>

        {/* ── SWOT ── */}
        <div className="card report-card">
          <h4 className="report-section-heading">⚡ SWOT Analysis</h4>
          <div className="swot-grid">
            <div className="swot-cell swot-strengths">
              <div className="swot-label">Strengths</div>
              {(data.swot?.strengths || []).map((s, i) => (
                <div className="swot-item" key={i}>✓ {s}</div>
              ))}
            </div>
            <div className="swot-cell swot-weaknesses">
              <div className="swot-label">Weaknesses</div>
              {(data.swot?.weaknesses || []).map((s, i) => (
                <div className="swot-item" key={i}>✗ {s}</div>
              ))}
            </div>
            <div className="swot-cell swot-opportunities">
              <div className="swot-label">Opportunities</div>
              {(data.swot?.opportunities || []).map((s, i) => (
                <div className="swot-item" key={i}>↑ {s}</div>
              ))}
            </div>
            <div className="swot-cell swot-threats">
              <div className="swot-label">Threats</div>
              {(data.swot?.threats || []).map((s, i) => (
                <div className="swot-item" key={i}>⚠ {s}</div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Revenue + Risks ── */}
        <div className="report-two-cards">
          <div className="card report-card">
            <ReportSection title="💰 Revenue Models" color="var(--secondary)">
              <div className="report-list">
                {(data.revenueModels || []).map((item, i) => (
                  <ListItem key={i} text={item} />
                ))}
              </div>
            </ReportSection>
          </div>

          <div className="card report-card">
            <ReportSection title="⚠️ Potential Risks" color="var(--accent)">
              <div className="report-list">
                {(data.risks || []).map((item, i) => (
                  <ListItem key={i} text={item} />
                ))}
              </div>
            </ReportSection>
          </div>
        </div>

        {/* ── MVP + Future ── */}
        <div className="report-two-cards">
          <div className="card report-card">
            <ReportSection title="🚀 MVP Features" color="var(--primary)">
              <div className="chip-list">
                {(data.mvpFeatures || []).map((f, i) => (
                  <span className="chip" key={i}>{f}</span>
                ))}
              </div>
            </ReportSection>
          </div>

          <div className="card report-card">
            <ReportSection title="🔮 Future Enhancements" color="var(--secondary)">
              <div className="chip-list">
                {(data.futureEnhancements || []).map((f, i) => (
                  <span className="chip" key={i}>{f}</span>
                ))}
              </div>
            </ReportSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisReport;
