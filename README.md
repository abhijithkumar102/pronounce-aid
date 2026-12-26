# Pronounce Aid – Pronunciation Practice Web Application

> **Practice. Speak. Improve.**  
> An interactive, beginner-friendly web application designed to help students, English language learners, and professionals build speaking confidence through real-time speech recognition and text-to-speech feedback.

---

## 📌 Project Overview

**Pronounce Aid** is a modern client-side web application built with **React**, **Vite**, and the native **W3C Web Speech API**. It allows learners to practice English words and sentences using their device microphone, listen to natural audio pronunciations, visualize recognized speech transcripts, and monitor their practice history over time.

This project is specifically engineered to be clean, modular, transparent, and completely free of paid third-party APIs or subscription requirements, making it ideal for academic submissions, viva presentations, and student software portfolios.

---

## 🎯 Problem Statement

Non-native English speakers, students, and job seekers often struggle with spoken English pronunciation, articulation, and confidence. Traditional classroom environments may not offer sufficient one-on-one speaking practice, and commercial pronunciation software frequently requires paid subscriptions, expensive proprietary APIs, or intrusive account registrations.

### Project Objectives:
1. **Accessibility**: Provide a zero-cost, browser-based tool accessible without any API keys or paid services.
2. **Interactive Practice**: Allow users to practise both individual words and full contextual sentences at their own pace.
3. **Auditory & Visual Feedback**: Enable students to hear correct pronunciations and view immediate speech-to-text transcript comparisons.
4. **Data Privacy**: Store practice history entirely within the user's browser using `localStorage`, keeping user audio and records completely private.
5. **Academic Rigor**: Present an honest, clear technical design that explains the operational difference between speech-to-text matching and phonetic acoustic modeling.

---

## 🚀 Key Features

- **🏠 Comprehensive Homepage**:
  - Clear introduction with "Practice. Speak. Improve." branding.
  - Quick-start navigation to Word and Sentence practice modules.
  - Step-by-step 4-stage "How It Works" instructions.
  - Browser compatibility guidance.

- **🔤 Word Pronunciation Practice**:
  - Target word selection with categorized suggestions (Common, Challenging, Academic & Tech).
  - Custom word input to practice any English word.
  - **Listen Button**: Browser-native Text-to-Speech (SpeechSynthesis API).
  - **Microphone Practice**: Speech recognition (SpeechRecognition / webkitSpeechRecognition).
  - Instant textual comparison with visual status feedback (Matched, Close Attempt, Try Again).

- **💬 Sentence Pronunciation Practice**:
  - Categorized sentence bank (Daily Conversation, Academic & Professional, Fluency & Tongue Twisters).
  - Custom sentence input option.
  - Playback speed adjustment (0.75x Slow for learners, 0.9x Normal).
  - **Word-by-word visual highlight**: Colors matched words in green and missed words in red.
  - Live interim speech preview and matching percentage.

- **📊 Practice History & Analytics**:
  - Tracks target phrase, recognized speech, result status, match score, and timestamps.
  - Summary metrics: Total Attempts, Exact Matches, and Match Rate percentage.
  - Filter by All Attempts, Words Only, or Sentences Only.
  - Clear History modal with confirmation prompt.
  - Persisted in browser `localStorage`.

- **🎨 Modern, Responsive UI**:
  - Clean light theme with Royal Blue (`#2563eb`) and Violet Purple (`#7c3aed`) accents.
  - Card-based layout with smooth transitions and active microphone pulsing animations.
  - Fully responsive across desktop, tablet, and mobile devices.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React (v18+) | Component-based UI architecture, State hooks (`useState`, `useEffect`, `useRef`) |
| **Build Tool & Bundler** | Vite | Ultra-fast development server and optimized production bundling |
| **Speech-to-Text** | Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) | Native browser microphone audio transcription |
| **Text-to-Speech** | Web Speech API (`SpeechSynthesis`) | Browser audio articulation of target words and sentences |
| **Styling** | Modern CSS3 | Custom design system, CSS Variables, Flexbox, Grid, Media Queries |
| **Local Storage** | Web Storage API (`localStorage`) | Client-side persistence for practice session records |
| **Icons & Vectors** | Inline SVG | Zero-dependency, lightweight vector icons |

---

