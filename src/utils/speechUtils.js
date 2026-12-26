/**
 * speechUtils.js
 * Utility functions for Speech Recognition, Speech Synthesis,
 * Text Comparison, and LocalStorage Practice History.
 * 
 * Part of Pronounce Aid Web Application.
 */

// Key used for saving practice records in the browser's localStorage
const STORAGE_KEY = 'pronounce_aid_history';

/**
 * Checks if the browser supports Speech Recognition (Web Speech API).
 * Chromium browsers (Chrome, Edge, Brave, Opera) support webkitSpeechRecognition.
 */
export const isSpeechRecognitionSupported = () => {
  return typeof window !== 'undefined' && 
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
};

/**
 * Retrieves the SpeechRecognition constructor safely.
 */
export const getSpeechRecognition = () => {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
};

/**
 * Checks if Speech Synthesis (Text-to-Speech) is supported.
 */
export const isSpeechSynthesisSupported = () => {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
};

/**
 * Reads aloud a given text using browser SpeechSynthesis.
 * 
 * @param {string} text - The text to speak.
 * @param {object} options - Optional parameters: { rate: 0.9, pitch: 1, lang: 'en-US', onStart, onEnd, onError }
 */
export const speakText = (text, options = {}) => {
  if (!isSpeechSynthesisSupported()) {
    if (options.onError) {
      options.onError(new Error('Text-to-speech is not supported in this browser.'));
    }
    return;
  }

  // Cancel any ongoing speech to avoid overlap or queue delays
  window.speechSynthesis.cancel();

  if (!text || text.trim() === '') return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = options.lang || 'en-US';
  utterance.rate = options.rate || 0.95; // Slightly slower than 1.0 for clearer articulation
  utterance.pitch = options.pitch || 1.0;

  // Prefer natural English voices if loaded
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.default));
  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  if (options.onStart) utterance.onstart = options.onStart;
  if (options.onEnd) utterance.onend = options.onEnd;
  if (options.onError) utterance.onerror = options.onError;

  window.speechSynthesis.speak(utterance);
};

/**
 * Stops any active speech synthesis immediately.
 */
export const stopSpeaking = () => {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
};

/**
 * Cleans and normalizes text for fair comparison.
 * Converts to lowercase, strips punctuation, and trims extra spaces.
 */
export const normalizeText = (text) => {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’]/g, '') // remove punctuation
    .replace(/\s+/g, ' ')                           // normalize whitespace
    .trim();
};

/**
 * Computes Levenshtein Distance between two strings.
 * Used to calculate a similarity percentage for close attempts.
 */
export const getLevenshteinDistance = (a, b) => {
  const matrix = [];
  const lenA = a.length;
  const lenB = b.length;

  if (lenA === 0) return lenB;
  if (lenB === 0) return lenA;

  for (let i = 0; i <= lenB; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= lenA; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= lenB; i++) {
    for (let j = 1; j <= lenA; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[lenB][lenA];
};

/**
 * Compares recognized text with target text.
 * Returns match status, similarity percentage, and feedback message.
 * 
 * NOTE: This is a text-based comparison of speech recognition results.
 * It does NOT claim to perform acoustic/phonetic wave analysis.
 */
export const evaluatePronunciation = (target, recognized) => {
  const cleanTarget = normalizeText(target);
  const cleanRecognized = normalizeText(recognized);

  if (!cleanRecognized) {
    return {
      status: 'empty',
      percentage: 0,
      message: 'Speech not recognized. Please speak clearly into your microphone.',
      isMatch: false
    };
  }

  // Exact string match
  if (cleanTarget === cleanRecognized) {
    return {
      status: 'exact',
      percentage: 100,
      message: 'Excellent! Your spoken text matches the target.',
      isMatch: true
    };
  }

  // Calculate text similarity
  const maxLen = Math.max(cleanTarget.length, cleanRecognized.length);
  const dist = getLevenshteinDistance(cleanTarget, cleanRecognized);
  const similarity = Math.max(0, Math.round(((maxLen - dist) / maxLen) * 100));

  if (similarity >= 80) {
    return {
      status: 'close',
      percentage: similarity,
      message: `Very close attempt (${similarity}% match)! Try again for a perfect match.`,
      isMatch: false
    };
  }

  return {
    status: 'mismatch',
    percentage: similarity,
    message: `Good attempt, but different words were detected (${similarity}% match). Please try again.`,
    isMatch: false
  };
};

/**
 * Breaks down target and spoken sentences to highlight matched vs missed words.
 */
export const compareSentenceWords = (targetSentence, spokenSentence) => {
  const targetWords = targetSentence.trim().split(/\s+/);
  const spokenWords = normalizeText(spokenSentence).split(/\s+/);

  return targetWords.map((rawWord) => {
    const cleanWord = normalizeText(rawWord);
    const matched = spokenWords.includes(cleanWord);
    return {
      rawWord,
      cleanWord,
      matched
    };
  });
};

/**
 * Retrieves practice history from browser localStorage.
 */
export const getPracticeHistory = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load practice history from localStorage:', error);
    return [];
  }
};

/**
 * Saves a new practice item to localStorage.
 * Keeps the most recent 50 attempts.
 */
export const savePracticeHistoryItem = (item) => {
  try {
    const existing = getPracticeHistory();
    const newItem = {
      id: Date.now().toString(),
      type: item.type || 'word', // 'word' | 'sentence'
      target: item.target || '',
      recognized: item.recognized || '',
      result: item.result || 'Pending',
      percentage: typeof item.percentage === 'number' ? item.percentage : 0,
      isMatch: Boolean(item.isMatch),
      timestamp: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Prepend new item and keep up to 50
    const updated = [newItem, ...existing].slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('Failed to save practice item to localStorage:', error);
    return [];
  }
};

/**
 * Clears all practice history from localStorage.
 */
export const clearPracticeHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear practice history:', error);
    return false;
  }
};
