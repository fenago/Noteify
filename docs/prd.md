# Product Requirements Document (PRD)
## Transcript-to-Notes Application

### 1. Introduction
**Product Name:** Noteify (Working Title)
**Overview:** Noteify is a React-based web application designed to take raw transcripts from meetings, classes, or lectures and automatically convert them into structured, easy-to-read notes, study guides, and action items. 
**Long-term Vision:** While the Minimum Viable Product (MVP) focuses on processing text-based transcripts, the future vision includes allowing users to upload video and audio files from which the app will automatically extract the transcript before generating the notes.

### 2. Goals and Objectives
*   **Immediate Goal:** Provide a seamless, aesthetic interface where users can input text transcripts and receive AI-generated summaries, study guides, or meeting minutes.
*   **Target Audience:** Students attending long lectures, professionals keeping track of meetings, and content creators needing summaries of their videos.
*   **Value Proposition:** Save users hours of manual note-taking and review time by automating the extraction of key insights and action items.

### 3. User Stories
*   **As a student**, I want to paste my lecture transcript so that I can instantly get a bulleted study guide with key concepts highlighted.
*   **As a professional**, I want to upload a meeting transcript so that I can automatically generate meeting minutes and a checklist of action items.
*   **As a user**, I want to choose the format of the output (e.g., Study Guide, Meeting Notes, Action Items) so that the results are tailored to my needs.
*   **As a user**, I want to be able to copy or download the generated notes for use in my personal knowledge management system.
*   *(Future)* **As a user**, I want to upload a video file so the app can automatically extract the text transcript for me.

### 4. Functional Requirements

#### 4.1. Input Mechanisms
*   **Text Input Area:** A large, responsive text area for users to paste raw transcript text.
*   **File Upload (Text):** Support for uploading `.txt` and `.md` files containing transcripts.
*   **Output Mode Selection:** A toggle or dropdown allowing users to select the desired output format (e.g., "Class Notes", "Meeting Minutes", "Executive Summary").

#### 4.2. Note Generation & Processing
*   **AI Integration:** The application will pass the transcript and selected output mode to an AI API (e.g., OpenAI or Anthropic).
*   **Loading States:** The UI must display clear, aesthetically pleasing loading indicators (e.g., skeleton loaders, micro-animations) while the transcript is being processed.
*   **Error Handling:** Graceful error messages if the transcript is too long, the API fails, or the input is invalid.

#### 4.3. Output and Export
*   **Markdown Rendering:** The generated notes must be displayed in a clean, readable format using a Markdown viewer.
*   **Copy to Clipboard:** A single-click button to copy the formatted notes.
*   **Export Options:** Ability to download the notes as a `.md` or `.pdf` file.

### 5. Non-Functional Requirements
*   **Performance:** The UI should be highly responsive. API calls should complete within 10-30 seconds, depending on transcript length.
*   **Aesthetics & UI:** The application must feature a premium, dynamic design. This includes high-quality typography (e.g., Inter, Outfit), smooth gradients, glassmorphism effects, and micro-animations on interactive elements to create a "wow" factor.
*   **Responsiveness:** Must be fully usable on desktop, tablet, and mobile devices.

### 6. Architecture & Technology Stack
*   **Frontend Framework:** React.js (initialized via Vite for performance).
*   **Styling:** Vanilla CSS with a carefully curated design system (custom variables, modern color palettes, CSS animations).
*   **Markdown Parsing:** Libraries like `react-markdown` to render the AI output.
*   **Backend/API Layer:** A lightweight serverless function (e.g., Node.js/Express or Next.js API routes) to securely call the AI provider without exposing API keys on the frontend.
*   *(Future Phase) Video Processing:* Integration with an audio-transcription service (e.g., Whisper API) and cloud storage (e.g., AWS S3) for handling video file uploads.

### 7. Implementation Phases

#### Phase 1: The Core MVP (Current Focus)
*   Set up the React application and core styling architecture.
*   Implement the UI for pasting transcripts and selecting the output mode (Class vs. Meeting).
*   Integrate the AI API to process the transcript and return markdown notes.
*   Display the notes with a "Copy to Clipboard" feature.

#### Phase 2: Refinement and Export
*   Add file upload support for `.txt` and `.md` files.
*   Add functionality to export notes as PDF and Markdown files.
*   Implement advanced UI animations and polish the responsive design.

#### Phase 3: Video and Audio Integration (Future)
*   Implement video/audio file upload UI.
*   Integrate transcription API to extract text from media files.
*   Provide a dual-pane view showing the media player alongside the generated notes.

#### Phase 4: Persistence and Accounts (Future)
*   Add user authentication.
*   Create a dashboard to view and manage past transcripts and notes.
