import React, { useState } from 'react';
import { isSpeechRecognitionSupported } from '../utils/speechUtils';

/**
 * Navbar Component
 * Displays the application header, brand identity, navigation tabs,
 * and browser speech support status.
 */
export default function Navbar({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const speechSupported = isSpeechRecognitionSupported();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'word', label: 'Word Practice' },
    { id: 'sentence', label: 'Sentence Practice' },
    { id: 'history', label: 'Practice History' },
    { id: 'about', label: 'About' },
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Brand Logo & Name */}
        <div className="navbar-brand" onClick={() => handleNavClick('home')}>
          <div className="brand-icon-wrapper">
            <svg 
              className="brand-icon" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" x2="12" y1="19" y2="22" />
              <line x1="8" x2="16" y1="22" y2="22" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">Pronounce Aid</span>
            <span className="brand-tagline">Practice. Speak. Improve.</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Status Badge */}
        <div className="navbar-status-badge">
          {speechSupported ? (
            <span className="status-pill status-ready" title="Speech Recognition is supported in this browser">
              <span className="status-dot"></span> Web Speech Ready
            </span>
          ) : (
            <span className="status-pill status-warning" title="Speech Recognition is not supported. Please use Chrome or Edge.">
              <span className="status-dot warning"></span> Chrome/Edge Recommended
            </span>
          )}
        </div>

        {/* Mobile Menu Hamburger Button */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`mobile-nav-link ${activeTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
