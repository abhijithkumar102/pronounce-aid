import React, { useState, useEffect } from 'react';
import { getPracticeHistory, clearPracticeHistory } from '../utils/speechUtils';

export default function PracticeHistory({ setActiveTab }) {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'word' | 'sentence'
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const records = getPracticeHistory();
    setHistory(records);
  };

  const handleClearHistory = () => {
    clearPracticeHistory();
    setHistory([]);
    setShowClearConfirm(false);
  };

  // Filter records
  const filteredHistory = history.filter((item) => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  // Calculate stats
  const totalAttempts = history.length;
  const successfulMatches = history.filter((item) => item.isMatch).length;
  const matchRate = totalAttempts > 0 
    ? Math.round((successfulMatches / totalAttempts) * 100) 
    : 0;
  const wordCount = history.filter((item) => item.type === 'word').length;
  const sentenceCount = history.filter((item) => item.type === 'sentence').length;

  return (
    <div className="practice-container">
      {/* Header */}
      <div className="practice-header">
        <h1 className="practice-title">Practice History</h1>
        <p className="practice-subtitle">
          Review your past pronunciation attempts, recognition results, and track your progress over time.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{totalAttempts}</div>
          <div className="stat-label">Total Attempts</div>
        </div>
        <div className="stat-card stat-success">
          <div className="stat-number">{successfulMatches}</div>
          <div className="stat-label">Exact Matches</div>
        </div>
        <div className="stat-card stat-purple">
          <div className="stat-number">{matchRate}%</div>
          <div className="stat-label">Match Rate</div>
        </div>
        <div className="stat-card stat-info">
          <div className="stat-number">{wordCount} / {sentenceCount}</div>
          <div className="stat-label">Words / Sentences</div>
        </div>
      </div>

      {/* History Controls Bar */}
      <div className="history-toolbar">
        {/* Filter Buttons */}
        <div className="history-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Attempts ({history.length})
          </button>
          <button
            className={`filter-btn ${filter === 'word' ? 'active' : ''}`}
            onClick={() => setFilter('word')}
          >
            Words Only ({wordCount})
          </button>
          <button
            className={`filter-btn ${filter === 'sentence' ? 'active' : ''}`}
            onClick={() => setFilter('sentence')}
          >
            Sentences Only ({sentenceCount})
          </button>
        </div>

        {/* Clear History Button */}
        {history.length > 0 && (
          <button
            className="btn btn-outline-danger"
            onClick={() => setShowClearConfirm(true)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
            Clear History
          </button>
        )}
      </div>

      {/* Confirmation Modal for Clearing History */}
      {showClearConfirm && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <h3 className="modal-title">Clear Practice History?</h3>
            <p className="modal-text">
              Are you sure you want to delete all saved practice records? This will clear your history from your browser's localStorage.
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowClearConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={handleClearHistory}
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* History Records List */}
      {filteredHistory.length === 0 ? (
        <div className="empty-history-card">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <h3>No Practice Records Found</h3>
          <p>
            {history.length === 0
              ? 'You have not practiced any words or sentences yet. Your attempts will automatically appear here.'
              : 'No attempts found matching the selected filter.'}
          </p>
          <div className="empty-actions">
            <button className="btn btn-primary" onClick={() => setActiveTab('word')}>
              Practice Words
            </button>
            <button className="btn btn-secondary" onClick={() => setActiveTab('sentence')}>
              Practice Sentences
            </button>
          </div>
        </div>
      ) : (
        <div className="history-records-list">
          {filteredHistory.map((item) => (
            <div key={item.id} className="history-card">
              <div className="history-card-header">
                <div className="history-type-badge-group">
                  <span className={`badge-type ${item.type === 'word' ? 'badge-blue' : 'badge-purple'}`}>
                    {item.type === 'word' ? 'Word' : 'Sentence'}
                  </span>
                  <span className="history-date">{item.timestamp}</span>
                </div>

                <div className="history-result-badge-wrap">
                  <span className={`badge-result ${item.isMatch ? 'result-success' : 'result-warning'}`}>
                    {item.isMatch ? 'Matched (100%)' : `${item.percentage}% Similarity`}
                  </span>
                </div>
              </div>

              <div className="history-card-content">
                <div className="history-field">
                  <span className="field-tag">Target:</span>
                  <span className="field-value target-text">{item.target}</span>
                </div>
                <div className="history-field">
                  <span className="field-tag">Recognized:</span>
                  <span className={`field-value recognized-text ${item.isMatch ? 'text-success' : 'text-danger'}`}>
                    "{item.recognized || 'No speech detected'}"
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Storage Explanatory Card */}
      <div className="disclaimer-card">
        <div className="disclaimer-title">
          <span>💾</span> Local Storage Privacy Note
        </div>
        <p>
          All practice records are saved solely inside your browser's local storage (<code>localStorage</code>). 
          No audio recordings, microphone data, or personal details are uploaded or stored on any external server.
        </p>
      </div>
    </div>
  );
}
