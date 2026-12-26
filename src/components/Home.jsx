import React from 'react';

/**
 * Home Component
 * Landing page introducing Pronounce Aid, features, instructions,
 * and quick-start practice pathways.
 */
export default function Home({ setActiveTab }) {
  const steps = [
    {
      step: '01',
      title: 'Choose Word or Sentence',
      desc: 'Pick from curated practice lists or type your own English word or sentence.',
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
          <path d="M6 6h10"/>
          <path d="M6 10h10"/>
        </svg>
      )
    },
    {
      step: '02',
      title: 'Listen to Pronunciation',
      desc: 'Hear the target spoken with natural English text-to-speech audio.',
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
        </svg>
      )
    },
    {
      step: '03',
      title: 'Speak into Microphone',
      desc: 'Press the microphone button and clearly articulate the word or sentence.',
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          <line x1="12" x2="12" y1="19" y2="22"/>
          <line x1="8" x2="16" y1="22" y2="22"/>
        </svg>
      )
    },
    {
      step: '04',
      title: 'Review Text Feedback',
      desc: 'View recognized speech, compare text against the target, and track attempts in your history.',
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      )
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">
          <span className="badge-sparkle">✨</span> College Academic Project & Portfolio
        </div>
        
        <h1 className="hero-title">
          Pronounce <span className="gradient-text">Aid</span>
        </h1>
        
        <p className="hero-tagline">
          Practice. Speak. Improve.
        </p>

        <p className="hero-description">
          A modern, web-based pronunciation practice application designed to help 
          students and English learners develop speaking confidence. Practise words 
          and sentences with real-time speech recognition, listen to clear text-to-speech audio, 
          and receive instant feedback.
        </p>

        <div className="hero-actions">
          <button 
            className="btn btn-primary btn-large"
            onClick={() => setActiveTab('word')}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Start Word Practice
          </button>
          
          <button 
            className="btn btn-secondary btn-large"
            onClick={() => setActiveTab('sentence')}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" x2="21" y1="6" y2="6"/>
              <line x1="8" x2="21" y1="12" y2="12"/>
              <line x1="8" x2="21" y1="18" y2="18"/>
              <line x1="3" x2="3.01" y1="6" y2="6"/>
              <line x1="3" x2="3.01" y1="12" y2="12"/>
              <line x1="3" x2="3.01" y1="18" y2="18"/>
            </svg>
            Sentence Practice
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div className="practice-options-grid">
          <div className="option-card" onClick={() => setActiveTab('word')}>
            <div className="option-icon-box option-blue">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7V4h16v3"/>
                <path d="M9 20h6"/>
                <path d="M12 4v16"/>
              </svg>
            </div>
            <h3>Word Practice</h3>
            <p>
              Type any word or pick commonly mispronounced words. Listen to 
              clear audio and speak to test your recognition.
            </p>
            <span className="card-link-text">Practice Words &rarr;</span>
          </div>

          <div className="option-card" onClick={() => setActiveTab('sentence')}>
            <div className="option-icon-box option-purple">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>Sentence Practice</h3>
            <p>
              Practise conversational, academic, and tongue-twister sentences 
              with word-by-word matching visualization.
            </p>
            <span className="card-link-text">Practice Sentences &rarr;</span>
          </div>

          <div className="option-card" onClick={() => setActiveTab('history')}>
            <div className="option-icon-box option-emerald">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3>Practice History</h3>
            <p>
              Track your past practice attempts, recognized speech results, 
              and accuracy statistics saved locally in your browser.
            </p>
            <span className="card-link-text">View History &rarr;</span>
          </div>
        </div>
      </section>

      {/* Instructions: How It Works */}
      <section className="instructions-section">
        <div className="section-header">
          <h2 className="section-title">How To Use Pronounce Aid</h2>
          <p className="section-subtitle">
            Follow these four simple steps to get started with your pronunciation practice.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((item, index) => (
            <div key={index} className="step-card">
              <div className="step-header">
                <div className="step-icon-wrap">{item.icon}</div>
                <span className="step-number">{item.step}</span>
              </div>
              <h4 className="step-title">{item.title}</h4>
              <p className="step-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browser Compatibility & Guidelines Banner */}
      <section className="browser-tip-section">
        <div className="tip-card">
          <div className="tip-icon">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </div>
          <div className="tip-content">
            <h4>Browser Recommendation & Methodology Notice</h4>
            <p>
              For the best experience, please use <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong>, 
              as they provide native support for the W3C Web Speech Recognition API. Microphone permission will only be 
              requested when you click the microphone button.
            </p>
            <p className="tip-disclaimer">
              * Note: Pronounce Aid uses speech-to-text text comparison to verify whether the recognized words match the target. 
              It does not claim to perform acoustic phoneme scoring or accent quality measurement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
