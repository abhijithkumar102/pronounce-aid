import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import WordPractice from './components/WordPractice';
import SentencePractice from './components/SentencePractice';
import PracticeHistory from './components/PracticeHistory';
import About from './components/About';
import { isSpeechRecognitionSupported } from './utils/speechUtils';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const speechSupported = isSpeechRecognitionSupported();

  return (
    <div className="app-layout">
      {/* Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Browser Compatibility Notice Banner (if unsupported browser like Firefox) */}
      {!speechSupported && (
        <div className="browser-warning-banner">
          <div className="browser-warning-content">
            <span className="warning-icon">⚠️</span>
            <span>
              <strong>Browser Compatibility Notice:</strong> Your current browser does not support the Web Speech Recognition API. 
              For full voice practice features, please open this application in <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong>. 
              Text-to-speech listening is still active.
            </span>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'word' && <WordPractice />}
        {activeTab === 'sentence' && <SentencePractice />}
        {activeTab === 'history' && <PracticeHistory setActiveTab={setActiveTab} />}
        {activeTab === 'about' && <About />}
      </main>

      {/* Professional Footer */}
      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-brand-col">
            <div className="footer-brand-title">
              <svg 
                viewBox="0 0 24 24" 
                width="20" 
                height="20" 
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
              <span>Pronounce Aid</span>
            </div>
            <p className="footer-brand-desc">
              Practice. Speak. Improve. A browser-based pronunciation practice tool designed for students, English learners, and academic portfolios.
            </p>
          </div>

          <div className="footer-links-col">
            <h4>Quick Navigation</h4>
            <ul>
              <li><button onClick={() => setActiveTab('home')}>Home</button></li>
              <li><button onClick={() => setActiveTab('word')}>Word Practice</button></li>
              <li><button onClick={() => setActiveTab('sentence')}>Sentence Practice</button></li>
              <li><button onClick={() => setActiveTab('history')}>Practice History</button></li>
              <li><button onClick={() => setActiveTab('about')}>About Project</button></li>
            </ul>
          </div>

          <div className="footer-tech-col">
            <h4>Core Architecture</h4>
            <p className="footer-tech-text">
              Powered by <strong>React</strong>, <strong>Vite</strong>, and native <strong>W3C Web Speech API</strong>. 
              Zero paid APIs required. 100% client-side privacy.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Pronounce Aid. Academic Portfolio Project.</p>
          <p className="footer-disclaimer-small">
            * Speech recognition relies on text transcription matching and does not provide phonetic acoustic scoring.
          </p>
        </div>
      </footer>
    </div>
  );
}
