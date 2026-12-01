
import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  X,
  MessageCircle,
  ArrowRight,
  Footprints,
  Hand
} from "lucide-react";

export default function VoiceGuide({ page = "Home", onNavigate }) {
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [muted, setMuted] = useState(false);
  const [language, setLanguage] = useState("hi-IN");
  const [message, setMessage] = useState("");
  const [walking, setWalking] = useState(false);
  const [gesture, setGesture] = useState("welcome");
  const [reply, setReply] = useState(
    "Hello! Main aapka AutoGrowthAI guide hoon. Aapko kis cheez mein help chahiye?"
  );

  const recognitionRef = useRef(null);
  const greetedRef = useRef(false);
  const timerRef = useRef(null);

  const guides = {
    Home: "Namaste! Welcome to AutoGrowthAI. Main aapka personal growth guide hoon. Yahan aap apna business analyse kar sakte hain, professional website bana sakte hain aur naye clients find kar sakte hain. Chaliye, main aapko sab kuch dikhata hoon.",
    "AI Business Chat": "Welcome to AI Business Chat. Yahan aap mujhse business, marketing, investment aur earning ke baare mein kuch bhi pooch sakte hain.",
    "Business Analyzer": "Is page par apne business ki details enter kijiye. Main aapko business growth strategy, investment priorities aur client acquisition plan samjhaunga.",
    "Website Builder": "Welcome to Website Builder. Yahan aap apne business ke liye professional, mobile-friendly aur SEO-ready website create kar sakte hain.",
    "Content Studio": "Yahan aap AI ki help se promotional posters, videos aur marketing content create kar sakte hain.",
    "Client Finder": "Yahan aap apne business ke liye relevant clients identify kar sakte hain aur personalised outreach messages prepare kar sakte hain.",
    "Student Earning": "Welcome! Yahan aap available skill-based opportunities, client tasks aur commission tracking explore kar sakte hain.",
    Pricing: "Yahan aap AutoGrowthAI ke available plans aur demo pricing compare kar sakte hain."
  };

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const speak = (text, action = "talk") => {
    if (!text) return;

    setReply(text);
    setGesture(action);

    if (muted || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.95;
    utterance.pitch = 1.08;

    utterance.onstart = () => {
      setSpeaking(true);
      setGesture(action);
    };

    utterance.onend = () => {
      setSpeaking(false);
      setGesture("welcome");
    };

    utterance.onerror = () => {
      setSpeaking(false);
      setGesture("welcome");
    };

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!greetedRef.current) {
      greetedRef.current = true;

      const timer = window.setTimeout(() => {
        setOpen(true);
        speak(guides[page] || guides.Home, "welcome");
      }, 1200);

      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (open && greetedRef.current) {
      const timer = window.setTimeout(() => {
        speak(
          guides[page] || guides.Home,
          "point"
        );
      }, 350);

      return () => window.clearTimeout(timer);
    }
  }, [page]);

  useEffect(() => {
    return () => {
      stopSpeech();
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setReply(
        "Your browser does not support voice input. Please type your question."
      );
      return;
    }

    stopSpeech();

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setGesture("listen");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setMessage(spokenText);
      setListening(false);
      setGesture("welcome");
    };

    recognition.onerror = () => {
      setListening(false);
      setGesture("welcome");
      setReply("Sorry, main aapki voice samajh nahi paaya. Dobara try kijiye.");
    };

    recognition.onend = () => {
      setListening(false);
      setGesture("welcome");
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleMessage = () => {
    const text = message.trim();
    if (!text) return;

    const lower = text.toLowerCase();

    const destinations = [
      {
        words: ["website", "web site", "website builder"],
        page: "Website Builder"
      },
      {
        words: ["business analyse", "business analyzer", "analyse business"],
        page: "Business Analyzer"
      },
      {
        words: ["client", "customer", "leads"],
        page: "Client Finder"
      },
      {
        words: ["poster", "video", "content"],
        page: "Content Studio"
      },
      {
        words: ["earning", "earn money", "student"],
        page: "Student Earning"
      },
      {
        words: ["pricing", "price", "plans"],
        page: "Pricing"
      },
      {
        words: ["chatbot", "business chat"],
        page: "AI Business Chat"
      }
    ];

    const destination = destinations.find(item =>
      item.words.some(word => lower.includes(word))
    );

    setMessage("");

    if (destination && onNavigate) {
      setWalking(true);
      setGesture("point");

      speak(
        `Bilkul! Mere saath aaiye. Main aapko ${destination.page} section par lekar chalta hoon.`,
        "point"
      );

      window.setTimeout(() => {
        onNavigate(destination.page);
        setWalking(false);
        setGesture("welcome");
      }, 1400);

      return;
    }

    speak(
      `Aapne poocha: ${text}. Main aapki help karne ke liye yahan hoon. Is feature ka detailed AI answer chatbot se milega. Aap AI Business Chat section mein bhi ja sakte hain.`,
      "talk"
    );
  };

  const explainAgain = () => {
    speak(
      guides[page] || guides.Home,
      "point"
    );
  };

  return (
    <>
      <style>{`
        .ag-guide-root {
          position: fixed;
          right: 25px;
          bottom: 22px;
          z-index: 9999;
          font-family: Inter, system-ui, sans-serif;
        }

        .ag-guide-panel {
          width: 340px;
          max-width: calc(100vw - 28px);
          margin-bottom: 15px;
          overflow: hidden;
          border-radius: 23px;
          color: #f7f9ff;
          background: #0d1c31;
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: 0 20px 70px rgba(0,0,0,.38);
          animation: ag-panel-in .35s ease both;
        }

        @keyframes ag-panel-in {
          from { opacity: 0; transform: translateY(18px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .ag-guide-head {
          padding: 16px 18px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .ag-guide-status {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          letter-spacing: 1.8px;
          font-weight: 800;
          color: #91a8c4;
        }

        .ag-guide-status i {
          height: 8px;
          width: 8px;
          border-radius: 50%;
          background: #35d69b;
          box-shadow: 0 0 12px #35d69b;
        }

        .ag-guide-head button {
          background: transparent;
          border: 0;
          color: white;
          cursor: pointer;
          padding: 5px;
        }

        .ag-character-stage {
          height: 260px;
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: hidden;
          background: radial-gradient(ellipse at 50% 62%, #1c4267 0%, #10243d 45%, #0d1c31 76%);
        }

        .ag-character-stage:after {
          content: "";
          position: absolute;
          bottom: 10px;
          width: 135px;
          height: 14px;
          border-radius: 50%;
          background: rgba(0,0,0,.3);
          filter: blur(7px);
        }

        .ag-person {
          width: 170px;
          height: 235px;
          position: relative;
          z-index: 2;
          transform-origin: bottom center;
          animation: ag-idle 3s ease-in-out infinite;
        }

        .ag-person.walking {
          animation: ag-walk .42s ease-in-out infinite alternate;
        }

        @keyframes ag-idle {
          0%,100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-5px) rotate(1deg); }
        }

        @keyframes ag-walk {
          from { transform: translateY(0) rotate(-5deg); }
          to { transform: translateY(-8px) rotate(5deg); }
        }

        .ag-head {
          position: absolute;
          width: 75px;
          height: 87px;
          top: 5px;
          left: 48px;
          border-radius: 43% 43% 48% 48%;
          background: linear-gradient(120deg,#ffcfaa,#e99a70);
          z-index: 5;
          box-shadow: inset -7px -2px 0 rgba(173,91,57,.09);
        }

        .ag-hair {
          position: absolute;
          width: 79px;
          height: 43px;
          top: -3px;
          left: -2px;
          border-radius: 45% 48% 23% 22%;
          background: #27344a;
          z-index: 7;
        }

        .ag-hair:after {
          content: "";
          position: absolute;
          right: -3px;
          bottom: -5px;
          width: 20px;
          height: 24px;
          border-radius: 0 0 80% 20%;
          background: #27344a;
          transform: rotate(-10deg);
        }

        .ag-eye {
          position: absolute;
          top: 46px;
          width: 6px;
          height: 7px;
          border-radius: 50%;
          background: #243349;
          z-index: 9;
        }

        .ag-eye.left { left: 19px; }
        .ag-eye.right { right: 19px; }

        .ag-mouth {
          position: absolute;
          left: 31px;
          top: 64px;
          width: 13px;
          height: 5px;
          border-bottom: 2px solid #a44e49;
          border-radius: 50%;
          z-index: 9;
        }

        .ag-person.speaking .ag-mouth {
          animation: ag-mouth-talk .18s infinite alternate;
        }

        @keyframes ag-mouth-talk {
          from { height: 3px; width: 9px; left: 33px; }
          to { height: 11px; width: 12px; left: 31px; background: #a64c47; }
        }

        .ag-neck {
          position: absolute;
          top: 82px;
          left: 72px;
          width: 28px;
          height: 28px;
          background: #e99a70;
          z-index: 3;
        }

        .ag-body {
          position: absolute;
          top: 96px;
          left: 30px;
          width: 110px;
          height: 91px;
          border-radius: 35px 35px 10px 10px;
          background: linear-gradient(125deg,#ff944f,#ed7131);
          z-index: 4;
          box-shadow: inset -8px 0 rgba(180,72,25,.12);
        }

        .ag-shirt-line {
          position: absolute;
          left: 55px;
          top: 17px;
          width: 1px;
          height: 22px;
          background: rgba(255,255,255,.7);
          transform: rotate(12deg);
        }

        .ag-arm {
          position: absolute;
          top: 107px;
          width: 25px;
          height: 76px;
          border-radius: 18px;
          background: #f1ad83;
          transform-origin: top center;
          z-index: 3;
        }

        .ag-arm.left {
          left: 23px;
          transform: rotate(28deg);
        }

        .ag-arm.right {
          right: 22px;
          transform: rotate(-28deg);
        }

        .ag-person.gesture-talk .ag-arm.left {
          animation: ag-left-talk .8s ease-in-out infinite alternate;
        }

        .ag-person.gesture-talk .ag-arm.right {
          animation: ag-right-talk .8s ease-in-out infinite alternate;
        }

        .ag-person.gesture-point .ag-arm.right {
          animation: ag-point .8s ease-in-out infinite alternate;
        }

        .ag-person.gesture-welcome .ag-arm.right {
          animation: ag-wave .65s ease-in-out infinite alternate;
        }

        .ag-person.gesture-listen .ag-arm.left {
          animation: ag-listen .8s ease-in-out infinite alternate;
        }

        @keyframes ag-left-talk {
          to { transform: rotate(45deg); }
        }

        @keyframes ag-right-talk {
          to { transform: rotate(-48deg); }
        }

        @keyframes ag-point {
          to { transform: rotate(-105deg) translateY(-12px); }
        }

        @keyframes ag-wave {
          to { transform: rotate(-85deg) translateY(-8px); }
        }

        @keyframes ag-listen {
          to { transform: rotate(65deg); }
        }

        .ag-leg {
          position: absolute;
          top: 176px;
          width: 30px;
          height: 43px;
          border-radius: 7px 7px 10px 10px;
          background: #273b58;
          transform-origin: top center;
          z-index: 2;
        }

        .ag-leg.left { left: 51px; }
        .ag-leg.right { right: 51px; }

        .ag-person.walking .ag-leg.left {
          animation: ag-step .42s ease-in-out infinite alternate;
        }

        .ag-person.walking .ag-leg.right {
          animation: ag-step .42s ease-in-out infinite alternate-reverse;
        }

        @keyframes ag-step {
          to { transform: rotate(24deg) translateY(-4px); }
        }

        .ag-shoe {
          position: absolute;
          bottom: -3px;
          left: -6px;
          width: 39px;
          height: 13px;
          background: #f5f7fb;
          border-radius: 10px 12px 5px 5px;
        }

        .ag-wave {
          position: absolute;
          z-index: 8;
          bottom: 13px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 8px;
          background: #193958;
          color: #d8ebff;
          border: 1px solid #355778;
          padding: 8px 13px;
          border-radius: 30px;
          font-size: 11px;
          white-space: nowrap;
        }

        .ag-guide-content {
          padding: 15px 18px 19px;
        }

        .ag-guide-content h3 {
          margin: 0 0 7px;
          font-size: 19px;
          color: white;
        }

        .ag-guide-content p {
          font-size: 12px;
          line-height: 1.65;
          color: #a9bbd0;
          margin: 0 0 13px;
        }

        .ag-reply {
          padding: 10px;
          margin-bottom: 13px;
          border-radius: 10px;
          background: rgba(255,255,255,.055);
          color: #c9dbef;
          font-size: 12px;
          line-height: 1.6;
        }

        .ag-guide-content label {
          display: block;
          font-size: 10px;
          color: #8da3bc;
          margin-bottom: 7px;
        }

        .ag-guide-content select,
        .ag-guide-content input {
          box-sizing: border-box;
          width: 100%;
          color: white;
          background: #172f4b;
          border: 1px solid #294866;
          border-radius: 10px;
          padding: 12px;
          outline: none;
          min-width: 0;
        }

        .ag-guide-content select {
          margin-bottom: 11px;
        }

        .ag-guide-content input::placeholder {
          color: #8298b1;
        }

        .ag-input-row {
          display: flex;
          gap: 7px;
        }

        .ag-input-row input {
          flex: 1;
        }

        .ag-input-row button {
          border: 0;
          border-radius: 10px;
          padding: 0 12px;
          cursor: pointer;
          color: white;
          background: #203f60;
        }

        .ag-input-row .ag-send {
          background: #ff873c;
        }

        .ag-replay {
          margin-top: 12px;
          padding: 5px 0;
          display: flex;
          gap: 7px;
          align-items: center;
          border: 0;
          background: transparent;
          color: #ffad71;
          cursor: pointer;
          font-size: 12px;
        }

        .ag-disclaimer {
          margin: 9px 0 0 !important;
          font-size: 10px !important;
          color: #758ba5 !important;
        }

        .ag-launcher {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 14px 8px 9px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 40px;
          background: #102944;
          color: white;
          cursor: pointer;
          box-shadow: 0 8px 30px rgba(0,0,0,.28);
        }

        .ag-launcher-avatar {
          height: 43px;
          width: 36px;
          overflow: hidden;
          position: relative;
          border-radius: 25px 25px 10px 10px;
          background: #ff944f;
        }

        .ag-launcher-avatar:before {
          content: "";
          position: absolute;
          width: 23px;
          height: 24px;
          top: 3px;
          left: 7px;
          border-radius: 50%;
          background: #f0b08a;
          box-shadow: inset 0 5px #27344a;
        }

        .ag-launcher-label {
          font-size: 12px;
          font-weight: 700;
          display: flex;
          gap: 7px;
          align-items: center;
        }

        .ag-launcher-label i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #35d69b;
        }

        @media(max-width:480px) {
          .ag-guide-root {
            right: 10px;
            bottom: 10px;
          }

          .ag-guide-panel {
            width: min(340px, calc(100vw - 20px));
          }

          .ag-character-stage {
            height: 235px;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .ag-person,
          .ag-person *,
          .ag-guide-panel {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>

      <div className="ag-guide-root">

        {open && (
          <section className="ag-guide-panel">

            <header className="ag-guide-head">
              <div className="ag-guide-status">
                <i />
                YOUR AI GUIDE
              </div>

              <div>
                <button
                  title="Mute"
                  onClick={() => {
                    setMuted(!muted);
                    if (!muted) stopSpeech();
                  }}
                >
                  {muted
                    ? <VolumeX size={19} />
                    : <Volume2 size={19} />}
                </button>

                <button
                  title="Close guide"
                  onClick={() => {
                    setOpen(false);
                    stopSpeech();
                  }}
                >
                  <X size={19} />
                </button>
              </div>
            </header>

            {/* FULL BODY HUMAN CHARACTER */}

            <div className="ag-character-stage">

              <div className="ag-person
                ${walking ? "walking" : ""}
                ${speaking ? "speaking" : ""}
                gesture-${gesture}">

                <div className="ag-head">
                  <div className="ag-hair" />
                  <span className="ag-eye left" />
                  <span className="ag-eye right" />
                  <span className="ag-mouth" />
                </div>

                <div className="ag-neck" />

                <div className="ag-arm left" />
                <div className="ag-arm right" />

                <div className="ag-body">
                  <div className="ag-shirt-line" />
                </div>

                <div className="ag-leg left">
                  <div className="ag-shoe" />
                </div>

                <div className="ag-leg right">
                  <div className="ag-shoe" />
                </div>

              </div>

              <div className="ag-wave">
                <AudioLines size={15} />
                {listening
                  ? "Listening..."
                  : speaking
                    ? "Speaking..."
                    : walking
                      ? "Walking with you"
                      : "Ready to help"}
              </div>

            </div>

            <div className="ag-guide-content">

              <h3>Hi! I'm your growth partner.</h3>

              <p>
                Main aapka personal AI guide hoon.
                Chaliye, aapke business ko grow karte hain!
              </p>

              <div className="ag-reply">
                {reply}
              </div>

              <label htmlFor="ag-language">
                Conversation language
              </label>

              <select
                id="ag-language"
                value={language}
                onChange={e => setLanguage(e.target.value)}
              >
                <option value="hi-IN">Hindi / Hinglish</option>
                <option value="en-IN">English (India)</option>
                <option value="en-US">English (US)</option>
              </select>

              <div className="ag-input-row">

                <input
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Ask me anything..."
                  onKeyDown={e => {
                    if (e.key === "Enter") handleMessage();
                  }}
                />

                <button
                  title="Voice input"
                  onClick={
                    listening
                      ? () => recognitionRef.current?.stop()
                      : startListening
                  }
                >
                  {listening
                    ? <MicOff size={19} />
                    : <Mic size={19} />}
                </button>

                <button
                  className="ag-send"
                  title="Send"
                  onClick={handleMessage}
                >
                  <ArrowRight size={19} />
                </button>

              </div>

              <button
                className="ag-replay"
                onClick={explainAgain}
              >
                <Volume2 size={15} />
                Explain this page again
              </button>

              <p className="ag-disclaimer">
                Voice guidance uses your browser's speech features.
                Advanced AI conversations require a connected AI service.
              </p>

            </div>

          </section>
        )}

        <button
          className="ag-launcher"
          onClick={() => setOpen(!open)}
          aria-label="Open AI human guide"
        >
          <span className="ag-launcher-avatar" />
          <span className="ag-launcher-label">
            <i />
            AI Human Guide
          </span>
          <AudioLines size={17} />
        </button>

      </div>
    </>
  );
}
