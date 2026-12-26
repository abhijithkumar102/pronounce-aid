import React, { useState, useEffect, useRef } from 'react';
import {
  isSpeechRecognitionSupported,
  getSpeechRecognition,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
  evaluatePronunciation,
  savePracticeHistoryItem
} from '../utils/speechUtils';

// Curated suggested words categorized by learning focus
const SUGGESTED_WORDS = {
  'Common & Daily': [
    'comfortable',
    'vegetable',
    'schedule',
    'rhythm',
    'library',
    'february',
    'wednesday'
  ],
  'Challenging Pronunciations': [
    'thorough',
    'entrepreneur',
    'phenomenon',
    'pronunciation',
    'specific',
    'hierarchy',
    'mischievous'
  ],
  'Academic & Tech': [
    'algorithm',
    'variable',
    'hypothesis',
    'architecture',
    'database',
    'artificial',
    'synchronous'
  ]
};

export default function WordPractice() {
  const [targetWord, setTargetWord] = useState('pronunciation');
  const [customWordInput, setCustomWordInput] = useState('');
  const [activeCategory, setActiveCategory] = useState('Challenging Pronunciations');

  // Speech states
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [interimText, setInterimText] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Recognition ref
  const recognitionRef = useRef(null);
  const hasRecognitionSupport = isSpeechRecognitionSupported();
  const hasSynthesisSupport = isSpeechSynthesisSupported();

  // Clean up recognition and synthesis on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
      stopSpeaking();
    };
  }, []);

  // Handle word selection
  const handleSelectWord = (word) => {
    stopSpeaking();
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
    }
    setTargetWord(word);
    setRecognizedText('');
    setInterimText('');
    setEvaluation(null);
    setErrorMessage('');
  };

  // Handle custom word submission
  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const trimmed = customWordInput.trim();
    if (!trimmed) return;
    
    // Check if user entered multiple words
    const words = trimmed.split(/\s+/);
    if (words.length > 1) {
      setErrorMessage('Please enter a single word for Word Practice. For phrases, try Sentence Practice.');
      return;
    }

    handleSelectWord(trimmed);
    setCustomWordInput('');
  };

  // Text-To-Speech: Listen to target word
  const handleListen = () => {
    if (!hasSynthesisSupport) {
      setErrorMessage('Text-to-speech is not supported in this browser.');
      return;
    }

    setErrorMessage('');
    setIsSpeaking(true);

    speakText(targetWord, {
      rate: 0.9,
      pitch: 1.0,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: (err) => {
        console.error('Speech synthesis error:', err);
        setIsSpeaking(false);
        setErrorMessage('Failed to play pronunciation audio. Please try again.');
      }
    });
  };

  // Stop Text-To-Speech
  const handleStopListeningAudio = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  // Speech-To-Text: Start Microphone Recording
  const handleStartRecording = () => {
    if (!hasRecognitionSupport) {
      setErrorMessage(
        'Speech Recognition is not supported by your current browser. Please try Google Chrome or Microsoft Edge.'
      );
      return;
    }

    // Stop audio output so microphone doesn't pick it up
    stopSpeaking();
    setIsSpeaking(false);

    // Stop existing instance if running
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
    }

    // Reset results
    setRecognizedText('');
    setInterimText('');
    setEvaluation(null);
    setErrorMessage('');

    const SpeechRecognition = getSpeechRecognition();
    const recognition = new SpeechRecognition();

    recognition.lang = 'en-US';
    recognition.continuous = false; // single word utterance
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      if (interimTranscript) {
        setInterimText(interimTranscript);
      }

      if (finalTranscript) {
        const spoken = finalTranscript.trim();
        setRecognizedText(spoken);
        setInterimText('');

        // Evaluate pronunciation against target word
        const result = evaluatePronunciation(targetWord, spoken);
        setEvaluation(result);

        // Save result to practice history in localStorage
        savePracticeHistoryItem({
          type: 'word',
          target: targetWord,
          recognized: spoken,
          result: result.isMatch ? 'Correct Match' : 'Try Again',
          percentage: result.percentage,
          isMatch: result.isMatch
        });
      }
    };

    recognition.onerror = (event) => {
      console.warn('Speech recognition error:', event.error);
      setIsListening(false);

      if (event.error === 'not-allowed') {
        setErrorMessage('Microphone access was denied. Please allow microphone permissions in your browser settings to practise.');
      } else if (event.error === 'no-speech') {
        setErrorMessage('Speech not recognized. No sound was detected. Please speak louder into your microphone.');
      } else if (event.error === 'audio-capture') {
        setErrorMessage('No microphone detected. Please plug in or enable your microphone.');
      } else if (event.error === 'network') {
        setErrorMessage('Network error during speech recognition. An active internet connection is required by the browser speech engine.');
      } else {
        setErrorMessage(`Recognition error: ${event.error}. Please try again.`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
      setErrorMessage('Could not activate speech recognition. Please refresh and try again.');
    }
  };

  // Stop recording manually
  const handleStopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
  };

  return (
    <div className="practice-container">
      {/* Page Title & Intro */}
      <div className="practice-header">
        <h1 className="practice-title">Word Pronunciation Practice</h1>
        <p className="practice-subtitle">
          Select or enter a word, listen to its correct pronunciation, and speak into your microphone to test your speech.
        </p>
      </div>

      {/* Main Target Card */}
      <div className="target-card">
        <div className="target-label">Target Word</div>
        <div className="target-display-word">{targetWord}</div>

        {/* Action Controls: Listen & Record */}
        <div className="practice-controls">
          {/* TTS Listen Button */}
          {!isSpeaking ? (
            <button
              className="btn btn-primary"
              onClick={handleListen}
              disabled={isListening}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
              Listen to Word
            </button>
          ) : (
            <button
              className="btn btn-warning"
              onClick={handleStopListeningAudio}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
              Stop Audio
            </button>
          )}

          {/* Microphone Recording Button */}
          {!isListening ? (
            <button
              className="btn btn-record"
              onClick={handleStartRecording}
              disabled={isSpeaking || !hasRecognitionSupport}
              title={!hasRecognitionSupport ? 'Speech Recognition not supported in this browser' : 'Click to start speaking'}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" x2="12" y1="19" y2="22"/>
                <line x1="8" x2="16" y1="22" y2="22"/>
              </svg>
              Start Speaking
            </button>
          ) : (
            <button
              className="btn btn-danger btn-pulse"
              onClick={handleStopRecording}
            >
              <span className="recording-dot"></span>
              Stop Recording
            </button>
          )}
        </div>

        {/* Live Recording Indicator */}
        {isListening && (
          <div className="listening-indicator">
            <span className="pulse-wave"></span>
            <span>Microphone active &bull; Please speak "{targetWord}" clearly...</span>
          </div>
        )}

        {/* Interim Speech Feedback */}
        {isListening && interimText && (
          <div className="interim-text-box">
            Hearing: <em>"{interimText}"</em>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="alert alert-error">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Evaluation & Feedback Result Card */}
        {evaluation && (
          <div className={`feedback-box ${evaluation.isMatch ? 'feedback-success' : 'feedback-warning'}`}>
            <div className="feedback-header">
              <div className="feedback-status-pill">
                {evaluation.isMatch ? '✅ Correct Pronunciation Detected' : '⚠️ Try Again'}
              </div>
              <span className="feedback-percentage">{evaluation.percentage}% Match</span>
            </div>

            <div className="feedback-body">
              <div className="feedback-row">
                <span className="label">Target Word:</span>
                <span className="value bold">{targetWord}</span>
              </div>
              <div className="feedback-row">
                <span className="label">Recognized Speech:</span>
                <span className={`value ${evaluation.isMatch ? 'text-success' : 'text-danger'}`}>
                  "{recognizedText || 'None'}"
                </span>
              </div>
            </div>

            <p className="feedback-message">{evaluation.message}</p>
          </div>
        )}
      </div>

      {/* Custom Word Input */}
      <div className="custom-input-card">
        <h3>Practise Any Word</h3>
        <p>Type any English word you would like to test:</p>
        <form onSubmit={handleCustomSubmit} className="input-form">
          <input
            type="text"
            className="text-input"
            placeholder="e.g. enthusiastic, temperature..."
            value={customWordInput}
            onChange={(e) => setCustomWordInput(e.target.value)}
          />
          <button type="submit" className="btn btn-secondary">
            Set Word
          </button>
        </form>
      </div>

      {/* Suggested Words Section */}
      <div className="suggestions-section">
        <h3>Suggested Practice Words</h3>
        
        {/* Category Tabs */}
        <div className="category-tabs">
          {Object.keys(SUGGESTED_WORDS).map((category) => (
            <button
              key={category}
              className={`category-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Word Chips */}
        <div className="words-chips-grid">
          {SUGGESTED_WORDS[activeCategory].map((word) => (
            <button
              key={word}
              className={`word-chip ${targetWord.toLowerCase() === word.toLowerCase() ? 'active' : ''}`}
              onClick={() => handleSelectWord(word)}
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Academic / Technical Disclaimer Card */}
      <div className="disclaimer-card">
        <div className="disclaimer-title">
          <span>ℹ️</span> About Recognition Feedback
        </div>
        <p>
          Pronounce Aid uses the browser's speech-to-text API to transcribe your spoken voice and compare the 
          resulting text with the target word. It confirms whether your pronunciation was intelligible enough 
          for standard speech recognition to match the word. It does not provide phonetic or acoustic scoring.
        </p>
      </div>
    </div>
  );
}
