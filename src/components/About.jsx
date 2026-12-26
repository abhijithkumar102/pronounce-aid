import React from 'react';

/**
 * About Component
 * Academic project details, architecture, technical breakdown,
 * honest system limitations, and developer profile section.
 */
export default function About() {
  const technologies = [
    {
      name: 'React 18',
      category: 'Frontend Framework',
      description: 'Used for declarative component-based UI architecture, state management with hooks (useState, useEffect, useRef).'
    },
    {
      name: 'Vite',
      category: 'Build Tool & Dev Server',
      description: 'Provides lightning-fast hot module replacement (HMR) and optimized modern JavaScript bundling.'
    },
    {
      name: 'Web Speech API (SpeechRecognition)',
      category: 'Speech-to-Text',
      description: 'Native browser interface for converting microphone audio into transcribed text without external API costs.'
    },
    {
      name: 'SpeechSynthesis API',
      category: 'Text-to-Speech',
      description: 'Browser audio synthesis engine used to articulate clear target English words and sentences.'
    },
    {
      name: 'Modern CSS3',
      category: 'User Interface',
      description: 'Custom responsive design system featuring CSS variables, flexbox, CSS grid, and mobile-friendly layouts.'
    },
    {
      name: 'Web Storage API (localStorage)',
      category: 'Data Persistence',
      description: 'Client-side storage used to persist user practice history and statistics locally without requiring a backend database.'
    }
  ];

  const futureEnhancements = [
    {
      title: 'International Phonetic Alphabet (IPA) Guides',
      desc: 'Display standard IPA phonetic spellings and syllable stress marks for every word.'
    },
    {
      title: 'Audio Waveform Visualizer',
      desc: 'Use Web Audio API to render real-time frequency/amplitude waves as the student speaks.'
    },
    {
      title: 'Client-Side Whisper (WASM)',
      desc: 'Incorporate lightweight ONNX or WebAssembly speech models for 100% offline speech recognition across all browsers.'
    },
    {
      title: 'Speech Playback Comparison',
      desc: 'Allow learners to record their own audio and listen to their own voice side-by-side with native text-to-speech.'
    }
  ];

  return (
    <div className="practice-container">
      {/* Header */}
      <div className="practice-header">
        <h1 className="practice-title">About Pronounce Aid</h1>
        <p className="practice-subtitle">
          Pronounce Aid – Pronunciation Practice Web Application designed as a Computer Science academic project and learning tool.
        </p>
      </div>

      {/* Project Overview Card */}
      <div className="about-card">
        <div className="about-section-header">
          <div className="about-icon-badge">🎯</div>
          <h2>Project Purpose & Motivation</h2>
        </div>
        <p>
          Pronunciation confidence is one of the most common hurdles faced by English as a Second Language (ESL) learners 
          and students preparing for interviews, academic presentations, and professional careers. 
        </p>
        <p>
          <strong>Pronounce Aid</strong> was conceived to provide a zero-cost, accessible, browser-native platform where learners 
          can practice speaking freely without anxiety. By combining the W3C Web Speech API (speech recognition and text-to-speech) 
          with an intuitive React interface, learners can independently listen to correct articulations and test their own spoken 
          words and sentences.
        </p>
      </div>

      {/* Technology Stack Grid */}
      <div className="about-card">
        <div className="about-section-header">
          <div className="about-icon-badge">⚡</div>
          <h2>Technologies Used</h2>
        </div>
        <div className="tech-stack-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-item-card">
              <div className="tech-category-tag">{tech.category}</div>
              <h4 className="tech-name">{tech.name}</h4>
              <p className="tech-desc">{tech.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Developer Information Card */}
      <div className="about-card">
        <div className="about-section-header">
          <div className="about-icon-badge">👨‍💻</div>
          <h2>Developer Information</h2>
        </div>
        <p className="developer-note">
          This project was developed for an academic computer science portfolio.
        </p>

        <div className="developer-profile-grid">
          <div className="profile-detail">
            <span className="profile-label">Project:</span>
            <span className="profile-value">Pronounce Aid – Pronunciation Practice Web Application</span>
          </div>

          <div className="profile-detail">
            <span className="profile-label">Developer / Student:</span>
            <span className="profile-value">Computer Science & Engineering Student</span>
          </div>

          <div className="profile-detail">
            <span className="profile-label">Course / Degree:</span>
            <span className="profile-value">B.Tech / B.E. Computer Science and Engineering</span>
          </div>

          <div className="profile-detail">
            <span className="profile-label">Academic Focus:</span>
            <span className="profile-value">Web Technologies, Speech Processing & HCI</span>
          </div>

          <div className="profile-detail">
            <span className="profile-label">Repository:</span>
            <span className="profile-value">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="profile-link"
              >
                GitHub Repository
              </a>
            </span>
          </div>

          <div className="profile-detail">
            <span className="profile-label">License:</span>
            <span className="profile-value">MIT Open Source License</span>
          </div>
        </div>
      </div>

      {/* Technical Limitations Card */}
      <div className="about-card alert-card-border">
        <div className="about-section-header">
          <div className="about-icon-badge">⚠️</div>
          <h2>Technical Scope & Limitations</h2>
        </div>
        <p>
          To maintain transparency and academic rigor, the following technical constraints are highlighted:
        </p>
        <ul className="limitations-list">
          <li>
            <strong>Text-Based Recognition Matching:</strong> The application relies on browser speech recognition 
            to transcribe spoken audio into text. It compares the recognized text with the target phrase. It does not 
            perform acoustic phoneme wave scoring, formant analysis, or stress/pitch curve detection.
          </li>
          <li>
            <strong>Browser Compatibility:</strong> Native Speech Recognition (<code>SpeechRecognition</code> / <code>webkitSpeechRecognition</code>) 
            is supported primarily in Chromium-based browsers (Google Chrome, Microsoft Edge, Brave, Opera). Browsers like Firefox currently lack native Web Speech recognition support enabled by default.
          </li>
          <li>
            <strong>Internet Requirement:</strong> In many browsers (such as Chrome), the Web Speech Recognition engine uses cloud speech models to convert audio to text, which requires an active internet connection.
          </li>
          <li>
            <strong>Ambient Noise Sensitivity:</strong> Background sounds, microphone quality, and volume levels can impact the transcription accuracy of the browser speech engine.
          </li>
        </ul>
      </div>

      {/* Future Enhancements */}
      <div className="about-card">
        <div className="about-section-header">
          <div className="about-icon-badge">🚀</div>
          <h2>Future Enhancements</h2>
        </div>
        <div className="roadmap-grid">
          {futureEnhancements.map((feat, index) => (
            <div key={index} className="roadmap-card">
              <div className="roadmap-number">0{index + 1}</div>
              <h4>{feat.title}</h4>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
