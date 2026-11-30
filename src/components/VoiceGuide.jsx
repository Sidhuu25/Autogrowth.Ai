import { useEffect, useRef, useState } from "react";
import { AudioLines, MessageCircle, Mic, MicOff, Volume2, VolumeX, X } from "lucide-react";

/*
 * A lightweight illustrated human-style guide, not a photorealistic avatar.
 * Speech synthesis and browser speech recognition availability varies by browser.
 */
export default function VoiceGuide({ page = "Home" }) {
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [muted, setMuted] = useState(false);
  const [language, setLanguage] = useState("hi-IN");
  const [message, setMessage] = useState("");
  const recognitionRef = useRef(null);
  const greetedRef = useRef(false);

  const guides = {
    Home: "Welcome to AutoGrowthAI! Main aapka AI growth guide hoon. Yahan aap business ideas analyse kar sakte hain, clients find kar sakte hain aur earning opportunities explore kar sakte hain. Chaliye shuru karte hain!",
    "AI Business Chat": "Yahan aap apne business ke baare mein mujhse kuch bhi pooch sakte hain. Main aapko practical steps aur clear action plan dunga.",
    "Business Analyzer": "Is page par apne business ki details bhariye. Hum aapke liye growth priorities, budget planning aur customer acquisition roadmap taiyaar karenge.",
    "Website Builder": "Yahan aap apne business ke liye website ka structure, content aur SEO plan bana sakte hain.",
    "Content Studio": "Yahan aap campaign ideas, poster concepts aur faceless video scripts create kar sakte hain.",
    "Client Finder": "Yahan relevant prospects research karke personalised outreach drafts banayein. Har message bhejne se pehle verify aur approve zaroor karein.",
    "Student Earning": "Yahan eligible members skill-based tasks, client communication aur commission tracking samajh sakte hain.",
    Pricing: "Yahan aap demo plans compare kar sakte hain. Final pricing aur paid features launch se pehle confirm honge."
  };

  const speak = (text) => {
    if (muted || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.96;
    utterance.pitch = 1.04;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!greetedRef.current) {
      greetedRef.current = true;
      const timer = window.setTimeout(() => { setOpen(true); }, 900);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (open && guides[page]) speak(guides[page]);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, open]);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMessage("Voice input is not supported in this browser. Please type your question.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setMessage(text);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  return (
    <div className="voice-guide">
      {open && (
        <section className="guide-panel glass-panel" aria-label="AI voice guide">
          <header className="guide-head">
            <div className="guide-status"><span className="status-dot" /> YOUR AI GUIDE</div>
            <div className="guide-actions">
              <button className="icon-button" title={muted ? "Unmute guide" : "Mute guide"} onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}</button>
              <button className="icon-button" title="Close guide" onClick={() => { setOpen(false); window.speechSynthesis?.cancel(); }}><X size={17}/></button>
            </div>
          </header>
          <div className={`guide-avatar ${speaking ? "is-speaking" : ""}`}>
            <div className="avatar-halo" />
            <div className="avatar-person">
              <div className="avatar-hair" />
              <div className="avatar-face"><span className="eye eye-left"/><span className="eye eye-right"/><span className="smile"/></div>
              <div className="avatar-neck"/>
              <div className="avatar-body"><span className="shirt-mark"/></div>
              <div className="avatar-arm arm-left"/><div className="avatar-arm arm-right"/>
            </div>
            <div className="avatar-wave"><AudioLines size={16}/>{speaking ? "Speaking" : listening ? "Listening" : "Ready to help"}</div>
          </div>
          <h3 className="guide-title">Hi, I’m your growth partner.</h3>
          <p className="guide-copy">Main Hindi, Hinglish aur English mein aapko har step par guide kar sakta hoon.</p>
          <label className="language-label" htmlFor="guide-language">Conversation language</label>
          <select id="guide-language" className="language-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="hi-IN">Hindi / Hinglish</option><option value="en-IN">English (India)</option><option value="en-US">English (US)</option>
          </select>
          <div className="guide-input-row">
            <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask me anything..." onKeyDown={(e) => e.key === "Enter" && message.trim() && speak(message)} />
            <button className={`mic-button ${listening ? "active" : ""}`} onClick={listening ? () => recognitionRef.current?.stop() : startListening} title="Speak"><Mic size={17}/></button>
            <button className="send-guide" onClick={() => message.trim() && speak(message)} title="Speak response"><AudioLines size={17}/></button>
          </div>
          <button className="guide-replay" onClick={() => speak(guides[page] || guides.Home)}> <Volume2 size={14}/> Explain this page again</button>
          <p className="guide-disclaimer">Voice features depend on browser support. Spoken answers are demo guidance until connected to the live AI service.</p>
        </section>
      )}
      <button className="guide-launcher" onClick={() => setOpen(!open)} aria-label="Open AI guide">
        <span className="launcher-avatar"><span className="launcher-face">☺</span></span>
        <span className="launcher-label"><span className="status-dot"/> AI Guide</span>
        <span className="launcher-wave"><AudioLines size={15}/></span>
      </button>
    </div>
  );
}