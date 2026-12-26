import React, { useState, useEffect, useRef } from 'react';
import {
  isSpeechRecognitionSupported,
  getSpeechRecognition,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
  evaluatePronunciation,
  compareSentenceWords,
  savePracticeHistoryItem
} from '../utils/speechUtils';

// Categorized sample sentences for diverse practice scenarios
const SAMPLE_SENTENCES = {
  'Daily Conversation': [
    'Good morning, how are you doing today?',
    'Could you please tell me the way to the library?',
    'I would like to order a warm cup of coffee.',
    'It was wonderful meeting you this afternoon.',
    'Thank you very much for your helpful guidance.'
  ],
  'Academic & Professional': [
    'Consistent practice is essential for effective communication.',
    'The engineering team presented their project findings yesterday.',
    'Artificial intelligence is transforming modern software development.',
    'Critical thinking enables students to solve complex challenges.',
    'We should analyze the experimental data before drawing conclusions.'
  ],
  'Pronunciation & Fluency': [
    'She sells seashells by the seashore.',
    'Peter Piper picked a peck of pickled peppers.',
    'Clear articulation improves confidence when speaking in public.',
    'How much wood would a woodchuck chuck if a woodchuck could chuck wood?',
    'A quick brown fox jumps gracefully over the lazy dog.'
  ]
};

export default function SentencePractice() {
  const [selectedCategory, setSelectedCategory] = useState('Daily Conversation');
  const [targetSentence, setTargetSentence] = useState(
    'Consistent practice is essential for effective communication.'
  );
  const [customSentenceInput, setCustomSentenceInput] = useState('');
  const [speechRate, setSpeechRate] = useState(0.9); // Default slightly deliberate for clarity

  // Speech Recognition States
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recognizedSentence, setRecognizedSentence] = useState('');
  const [interimText, setInterimText] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [wordBreakdown, setWordBreakdown] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const recognitionRef = useRef(null);
  const hasRecognitionSupport = isSpeechRecognitionSupported();
  const hasSynthesisSupport = isSpeechSynthesisSupported();

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
      stopSpeaking();
    };
  }, []);

  // Change selected sentence
  const handleSelectSentence = (sentence) => {
    stopSpeaking();
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
    }
    setTargetSentence(sentence);
    setRecognizedSentence('');
    setInterimText('');
    setEvaluation(null);
    setWordBreakdown([]);
    setErrorMessage('');
  };

  // Custom sentence submission
  const handleCustomSentenceSubmit = (e) => {
    e.preventDefault();
    const trimmed = customSentenceInput.trim();
    if (!trimmed) return;
    handleSelectSentence(trimmed);
    setCustomSentenceInput('');
  };

  // Text-To-Speech: Listen to sentence
  const handleListen = () => {
    if (!hasSynthesisSupport) {
      setErrorMessage('Text-to-speech is not supported in this browser.');
      return;
    }

    setErrorMessage('');
    setIsSpeaking(true);

    speakText(targetSentence, {
      rate: speechRate,
      pitch: 1.0,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: (err) => {
        console.error('Speech synthesis error:', err);
        setIsSpeaking(false);
        setErrorMessage('Failed to play audio. Please try again.');
      }
    });
  };

  // Stop Text-To-Speech
  const handleStopSpeaking = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  // Speech-To-Text: Start Microphone Recording for Sentence
  const handleStartRecording = () => {
    if (!hasRecognitionSupport) {
      setErrorMessage(
        'Speech Recognition is not supported by your current browser. Please try Google Chrome or Microsoft Edge.'
      );
      return;
    }

    stopSpeaking();
    setIsSpeaking(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
    }

    setRecognizedSentence('');
    setInterimText('');
    setEvaluation(null);
    setWordBreakdown([]);
    setErrorMessage('');

    const SpeechRecognition = getSpeechRecognition();
    const recognition = new SpeechRecognition();

    recognition.lang = 'en-US';
    recognition.continuous = false; // capture full sentence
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
        setRecognizedSentence(spoken);
        setInterimText('');

        // Text comparison
        const result = evaluatePronunciation(targetSentence, spoken);
        setEvaluation(result);

        // Word-level highlight breakdown
        const breakdown = compareSentenceWords(targetSentence, spoken);
        setWordBreakdown(breakdown);

        // Save result in localStorage
        savePracticeHistoryItem({
          type: 'sentence',
          target: targetSentence,
          recognized: spoken,
          result: result.isMatch ? 'Full Match' : result.percentage >= 70 ? 'Good Match' : 'Needs Practice',
          percentage: result.percentage,
          isMatch: result.isMatch
        });
      }
    };

    recognition.onerror = (event) => {
      console.warn('Speech recognition error:', event.error);
      setIsListening(false);

      if (event.error === 'not-allowed') {
        setErrorMessage('Microphone access was denied. Please allow microphone permissions in your browser settings.');
      } else if (event.error === 'no-speech') {
        setErrorMessage('Speech not recognized. No sound was detected. Please speak clearly into your microphone.');
      } else if (event.error === 'audio-capture') {
        setErrorMessage('No microphone detected. Please check your audio input device.');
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
      console.error('Failed to start recognition:', err);
      setIsListening(false);
      setErrorMessage('Could not activate speech recognition. Please refresh and try again.');
    }
  };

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
      {/* Header */}
      <div className="practice-header">
        <h1 className="practice-title">Sentence Pronunciation Practice</h1>
        <p className="practice-subtitle">
          Practice speaking complete English sentences to improve fluency, rhythm, and clarity.
        </p>
      </div>

      {/* Target Sentence Card */}
      <div className="target-card">
        <div className="target-header-meta">
          <span className="target-label">Target Sentence</span>
          
          {/* Audio Speed Selector */}
          <div className="speed-selector">
            <span className="speed-label">Playback Speed:</span>
            <button
              type="button"
              className={`speed-btn ${speechRate === 0.75 ? 'active' : ''}`}
              onClick={() => setSpeechRate(0.75)}
              title="Slow speed for careful listening"
            >
              0.75x (Slow)
            </button>
            <button
              type="button"
              className={`speed-btn ${speechRate === 0.9 ? 'active' : ''}`}
              onClick={() => setSpeechRate(0.9)}
              title="Standard learner speed"
            >
              0.9x (Normal)
            </button>
          </div>
        </div>

        {/* Display Target Sentence or Word-by-Word Highlighted View */}
        {wordBreakdown.length > 0 ? (
          <div className="sentence-breakdown-box">
            <div className="breakdown-label">Word Match Analysis:</div>
            <div className="breakdown-words">
              {wordBreakdown.map((item, index) => (
                <span
                  key={index}
                  className={`breakdown-word ${item.matched ? 'word-matched' : 'word-missed'}`}
                  title={item.matched ? 'Recognized in speech' : 'Not detected in recognized speech'}
                >
                  {item.rawWord}
                </span>
              ))}
            </div>
            <div className="breakdown-legend">
              <span className="legend-item"><span className="legend-dot matched"></span> Matched words</span>
              <span className="legend-item"><span className="legend-dot missed"></span> Missed / Unmatched words</span>
            </div>
          </div>
        ) : (
          <div className="target-display-sentence">
            "{targetSentence}"
          </div>
        )}

        {/* Controls: Listen & Record */}
        <div className="practice-controls">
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
              Listen to Sentence
            </button>
          ) : (
            <button
              className="btn btn-warning"
              onClick={handleStopSpeaking}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
              Stop Audio
            </button>
          )}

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

        {/* Live Mic Wave Indicator */}
        {isListening && (
          <div className="listening-indicator">
            <span className="pulse-wave"></span>
            <span>Microphone active &bull; Speak the sentence clearly at your natural pace...</span>
          </div>
        )}

        {/* Interim Speech Preview */}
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

        {/* Evaluation Feedback */}
        {evaluation && (
          <div className={`feedback-box ${evaluation.isMatch ? 'feedback-success' : evaluation.percentage >= 70 ? 'feedback-info' : 'feedback-warning'}`}>
            <div className="feedback-header">
              <div className="feedback-status-pill">
                {evaluation.isMatch 
                  ? '✅ Excellent! Sentence Matches Target' 
                  : evaluation.percentage >= 70 
                    ? '👍 Good Attempt! Few Words Differ' 
                    : '⚠️ Try Again'}
              </div>
              <span className="feedback-percentage">{evaluation.percentage}% Match</span>
            </div>

            <div className="feedback-body">
              <div className="feedback-row">
                <span className="label">Recognized Speech:</span>
                <span className="value bold">
                  "{recognizedSentence || 'None detected'}"
                </span>
              </div>
            </div>

            <p className="feedback-message">{evaluation.message}</p>
          </div>
        )}
      </div>

      {/* Custom Sentence Input Form */}
      <div className="custom-input-card">
        <h3>Practise Your Own Sentence</h3>
        <p>Type any custom phrase or sentence to practice speaking:</p>
        <form onSubmit={handleCustomSentenceSubmit} className="input-form">
          <input
            type="text"
            className="text-input"
            placeholder="Type your sentence here..."
            value={customSentenceInput}
            onChange={(e) => setCustomSentenceInput(e.target.value)}
          />
          <button type="submit" className="btn btn-secondary">
            Set Sentence
          </button>
        </form>
      </div>

      {/* Suggested Sentences Categories */}
      <div className="suggestions-section">
        <h3>Practice Sentences Library</h3>

        <div className="category-tabs">
          {Object.keys(SAMPLE_SENTENCES).map((cat) => (
            <button
              key={cat}
              className={`category-tab ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="sentences-list">
          {SAMPLE_SENTENCES[selectedCategory].map((s, idx) => (
            <div
              key={idx}
              className={`sentence-item-card ${targetSentence === s ? 'selected' : ''}`}
              onClick={() => handleSelectSentence(s)}
            >
              <div className="sentence-item-text">"{s}"</div>
              <button className="sentence-select-btn" type="button">
                {targetSentence === s ? 'Active' : 'Practise'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="disclaimer-card">
        <div className="disclaimer-title">
          <span>ℹ️</span> Sentence Recognition Note
        </div>
        <p>
          The application evaluates sentence pronunciation by transcribing spoken audio into text and checking 
          word presence and similarity. This highlights which words were recognized clearly by the browser. 
          It does not analyze intonation, rhythm, or phonetic acoustic waves.
        </p>
      </div>
    </div>
  );
}
