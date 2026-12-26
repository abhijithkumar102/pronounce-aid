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

## 📂 Project Structure

```text
pronounce-aid/
├── public/
│   └── favicon.svg              # Vector favicon icon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Top navigation bar & browser status badge
│   │   ├── Home.jsx             # Landing page, quick start & instructions
│   │   ├── WordPractice.jsx     # Word pronunciation practice module
│   │   ├── SentencePractice.jsx # Sentence practice with word-level diff
│   │   ├── PracticeHistory.jsx  # LocalStorage history & analytics
│   │   └── About.jsx            # Project details, limitations & developer info
│   ├── utils/
│   │   └── speechUtils.js       # Speech recognition, synthesis & text matching utilities
│   ├── App.jsx                  # Main application container & tab router
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global stylesheet & design system
├── index.html                   # HTML template with Google Fonts
├── package.json                 # Project dependencies & npm scripts
├── vite.config.js               # Vite configuration file
├── .gitignore                   # Git ignore specifications
└── README.md                    # Project documentation
```

---

## 💻 Installation & Setup Instructions

Follow these exact steps to clone, install, and run the project locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) installed (version 16.0 or higher recommended).
- A modern web browser supporting the Web Speech API (Google Chrome or Microsoft Edge recommended).
- Git installed on your system.

### Step 1: Open Terminal or Command Prompt
Navigate to your desired project directory:
```bash
cd your-desired-directory
```

### Step 2: Create or Clone the Project
If creating from scratch using Vite:
```bash
npm create vite@latest pronounce-aid -- --template react
cd pronounce-aid
```

### Step 3: Install Dependencies
Install the required React packages:
```bash
npm install
```

### Step 4: Start the Local Development Server
Run the Vite development server:
```bash
npm run dev
```

### Step 5: Open in Browser
Once the server starts, open your browser and navigate to:
```text
http://localhost:3000
```
*(or the port indicated in your terminal, such as `http://localhost:5173`)*.

---

## 📖 How to Use the Application

1. **Word Practice**:
   - Navigate to the **Word Practice** tab from the top menu.
   - Choose a word from the suggested categories or enter your own word in the custom input box.
   - Click **"Listen to Word"** to hear the proper English pronunciation.
   - Click **"Start Speaking"** and allow microphone access when prompted by the browser.
   - Speak the target word clearly into your microphone.
   - Review the recognized speech transcript, match percentage, and feedback message.

2. **Sentence Practice**:
   - Navigate to the **Sentence Practice** tab.
   - Choose a sentence category (Daily Conversation, Academic, or Fluency) or type a custom sentence.
   - Adjust the playback speed (0.75x Slow or 0.9x Normal) and click **"Listen to Sentence"**.
   - Click **"Start Speaking"** and recite the full sentence.
   - Inspect the **Word Match Analysis** to see which individual words were detected (green) or missed (red).

3. **Practice History**:
   - Navigate to the **Practice History** tab to view your past attempts.
   - Examine your overall match rate and total attempts.
   - Filter attempts by Words or Sentences, or clear history when starting fresh.

---

## 🌐 Browser Compatibility Notes

| Browser | Speech Recognition (Mic Input) | Text-to-Speech (Audio Output) | Recommended Status |
| :--- | :---: | :---: | :--- |
| **Google Chrome** | ✅ Full Support (`webkitSpeechRecognition`) | ✅ Full Support | ⭐ Highly Recommended |
| **Microsoft Edge** | ✅ Full Support (`SpeechRecognition`) | ✅ Full Support | ⭐ Highly Recommended |
| **Brave / Opera** | ✅ Full Support (Chromium engine) | ✅ Full Support | Compatible |
| **Mozilla Firefox** | ⚠️ Disabled by default | ✅ Full Support | Audio listening only |
| **Apple Safari** | ⚠️ Partial Support | ✅ Full Support | Varies by macOS/iOS version |

> **Why Chrome or Edge?**  
> The W3C Speech Recognition API implementation in Chromium browsers connects directly to Google/Microsoft cloud transcription engines, delivering reliable real-time speech recognition for web applications without requiring separate API keys.

---

## ⚠️ Academic Transparency & System Limitations

To uphold scientific honesty in academic presentations:

1. **Text-Based Matching vs. Phonetic Acoustic Analysis**:  
   Pronounce Aid evaluates spoken input by converting microphone audio into transcribed text via the browser's speech recognition engine and comparing the resulting text to the target word/sentence. It verifies whether spoken pronunciation was intelligible enough for standard speech recognition. It **does not** claim to analyze acoustic phoneme waveforms, formant frequencies, intonation pitch tracks, or vocal stress.

2. **Network Dependency**:  
   In most browsers, the Web Speech API uses cloud servers for transcription, requiring an active internet connection.

3. **Hardware & Environment**:  
   Microphone quality, background ambient noise, and speaking volume can influence transcription fidelity.

---

## 📸 Screenshots Section

*(You can capture screenshots of your running application and place them in an `assets/` or `screenshots/` folder to display here)*

| Home Page | Word Practice |
| :---: | :---: |
| *(Screenshot placeholder: Home Page)* | *(Screenshot placeholder: Word Practice)* |

| Sentence Practice | Practice History |
| :---: | :---: |
| *(Screenshot placeholder: Sentence Practice)* | *(Screenshot placeholder: Practice History)* |

---

## 🚀 Future Enhancements

- [ ] **International Phonetic Alphabet (IPA) Guides**: Add phonetic transcription symbols (e.g., `/prəˌnʌnsiˈeɪʃn/`) and syllable stress indicators.
- [ ] **Web Audio API Waveform Visualizer**: Display animated audio frequency bars while the user is speaking.
- [ ] **Side-by-Side Audio Comparison**: Allow learners to record their own voice and play it back immediately next to the native text-to-speech voice.
- [ ] **Offline Whisper Integration**: Integrate a lightweight WebAssembly / ONNX Whisper model for cross-browser offline speech recognition.
- [ ] **Custom Category Management**: Enable users to create and save their own practice lists.

---

## 👨‍💻 Developer & Academic Project Information

- **Project Title**: Pronounce Aid – Pronunciation Practice Web Application
- **Student / Developer**: *[Insert Your Name]*
- **Degree / Branch**: Bachelor of Technology (B.Tech) / Bachelor of Engineering (B.E.) in Computer Science & Engineering
- **Institution / College**: *[Insert Your College / University Name]*
- **Academic Year**: *[Insert Academic Year, e.g., 2026]*
- **Project Mentor / Guide**: *[Insert Mentor / Guide Name]*
- **GitHub Repository**: *[Insert Your GitHub Repository URL]*

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Feel free to use, modify, and extend it for academic and educational purposes.
