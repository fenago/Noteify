import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, FileText, CheckCircle, Brain, BookOpen, Presentation, Loader2, AlertCircle, Sun, Moon } from 'lucide-react';
import './index.css';

// --- MOCK API OR LOCALIZED BACKEND STAND-IN ---
// In Phase 1, we set up this structure to map to an AI endpoint. 
// For safety without real keys, this simulates a 2.5s network call and returns Markdown.
const processTranscriptWithAI = async (transcript, mode) => {
  return new Promise((resolve, reject) => {
    if (!transcript.trim()) {
      reject(new Error("Transcript cannot be empty."));
      return;
    }
    if (transcript.split(' ').length < 10) {
      reject(new Error("Transcript is too short to generate meaningful notes."));
      return;
    }
    
    // Simulate API delay
    setTimeout(() => {
      let output = "";
      switch (mode) {
        case 'study_guide':
          output = `## 📖 Study Guide\n\n### Key Concepts\n- **Core Theme One**: The transcript discusses fundamental principles relevant to the subject.\n- **Secondary Theme**: Important secondary points were brought up related to application.\n\n### Important Definitions\n1. *Concept A*: A critical theory discussed early on.\n2. *Concept B*: Practical implementation details.\n\n### Review Questions\n- What is the main takeaway from the first half?\n- How does Concept A apply to real-world scenarios?`;
          break;
        case 'action_items':
          output = `## ✅ Action Items & Next Steps\n\n### Immediate Tasks\n- [ ] **Review Materials**: Go over the key documents mentioned.\n- [ ] **Schedule Follow-up**: Set up the next sync or study session.\n\n### Long-term Goals\n- Implement the strategies discussed in the second section.\n- Finalize the project architecture by next week.\n\n> *Note: These action items were automatically synthesized from the timeline discussed.*`;
          break;
        case 'meeting_minutes':
        default:
          output = `## 📊 Meeting Minutes / Executive Summary\n\n### Overview\nThe session focused on strategic planning and reviewing current progress. Several key hurdles were addressed with proposed solutions.\n\n### Main Discussion Points\n*   **Topic 1**: Progress update on current deliverables.\n*   **Topic 2**: Resource allocation and timeline adjustments.\n*   **Topic 3**: Open Q&A addressing implementation risks.\n\n### Conclusion\nThe team agreed to move forward with the revised timeline and prioritize the core MVP features before adding polish.`;
          break;
      }
      resolve(output);
    }, 2500);
  });
};
// ----------------------------------------------

const MODES = [
  { id: 'meeting_minutes', label: 'Meeting Minutes', icon: <Presentation size={16} /> },
  { id: 'study_guide', label: 'Study Guide', icon: <BookOpen size={16} /> },
  { id: 'action_items', label: 'Action Items', icon: <CheckCircle size={16} /> },
];

function App() {
  const [transcript, setTranscript] = useState('');
  const [mode, setMode] = useState(MODES[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  }, [theme]);

  const handleGenerate = async () => {
    setError('');
    setResult('');
    setIsProcessing(true);

    try {
      const notes = await processTranscriptWithAI(transcript, mode);
      setResult(notes);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred during processing.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="app-container">
      <div className="theme-toggle-container">
        <div className="theme-switch-wrapper">
          <Moon size={16} />
          <div 
            className="theme-switch" 
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
          >
            <div className="theme-knob" />
          </div>
          <Sun size={16} />
        </div>
      </div>

      <header className="app-header">
        <h1 className="logo-text">
          <Brain size={40} color="#3b82f6" /> Noteify
        </h1>
        <p className="subtitle">Transform your transcripts into structured, actionable insights instantly.</p>
      </header>

      <main className="main-content">
        
        {/* Left Column: Input */}
        <section className="glass-panel">
          <h2><FileText size={20} className="text-blue-400" /> Input Transcript</h2>
          
          <div className="input-group">
            <span className="input-label">Output Mode</span>
            <div className="mode-selector">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  className={`mode-btn ${mode === m.id ? 'active' : ''}`}
                  onClick={() => setMode(m.id)}
                >
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    {m.icon} {m.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="input-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
            <span className="input-label">Raw Text</span>
            <textarea 
              className="textarea-field"
              placeholder="Paste your meeting, class, or lecture transcript here..."
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
            />
          </div>

          <button 
            className="btn-primary" 
            onClick={handleGenerate}
            disabled={isProcessing || !transcript.trim()}
          >
            {isProcessing ? (
              <><Loader2 className="loading-spinner" size={20} /> Synthesizing...</>
            ) : (
              <><Sparkles size={20} /> Generate Notes</>
            )}
          </button>
          
          {error && (
            <div className="error-message flex items-center gap-2">
               <AlertCircle size={16} /> {error}
            </div>
          )}
        </section>

        {/* Right Column: Output */}
        <section className="glass-panel">
          <h2><Sparkles size={20} color="#8b5cf6" /> Output Notes</h2>
          
          <div className="markdown-container">
            {isProcessing ? (
              <div className="empty-state">
                <Loader2 className="loading-spinner" size={40} color="#3b82f6" />
                <p>AI is analyzing your transcript.<br/>Extracting key insights...</p>
              </div>
            ) : result ? (
              <ReactMarkdown>{result}</ReactMarkdown>
            ) : (
              <div className="empty-state">
                <CheckCircle size={48} />
                <p>Your notes will appear here generated with rich markdown formatting.</p>
              </div>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
