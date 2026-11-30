
import { useState } from "react";
import {
  Activity, ArrowRight, ArrowUpRight, BarChart3, Bot, Check, ChevronRight, CirclePlay,
  FileText, Globe2, MessageCircle, MousePointer2, Plus, Send, Sparkles,
  Target, TrendingUp, Users, Wallet, Zap
} from "lucide-react";
import { askBusinessAI } from "../services/aiService";

const tools = [
  { title: "Business Analyzer", desc: "Get a clear growth roadmap and investment priorities.", icon: BarChart3, color: "orange", tag: "PLAN YOUR GROWTH" },
  { title: "Website Builder", desc: "Create a mobile-first website with SEO foundations.", icon: Globe2, color: "blue", tag: "BUILD YOUR PRESENCE" },
  { title: "Content Studio", desc: "Turn one brief into poster concepts and video scripts.", icon: CirclePlay, color: "purple", tag: "CREATE CONTENT" },
  { title: "Client Finder", desc: "Find your audience and write relevant outreach.", icon: Target, color: "green", tag: "GET MORE CLIENTS" }
];

const prompts = [
  "How do I start a business with a small budget?",
  "Find my first 10 clients",
  "Analyse my business idea"
];

export default function Home({ onNavigate }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! Welcome to AutoGrowthAI. 👋 I’m your business growth partner. Tell me what you’re working on — starting a business, finding clients, or building your income? We’ll figure out the next move together."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  async function sendMessage(text = input) {
    const value = text.trim();

    if (!value || loading) return;

    const currentHistory = messages;

    setMessages(prev => [
      ...prev,
      { role: "user", text: value }
    ]);

    setInput("");
    setLoading(true);

    try {
      const answer = await askBusinessAI({
        message: value,
        history: currentHistory,
        language: "auto"
      });

      setMessages(prev => [
        ...prev,
        { role: "assistant", text: answer }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: "I hit a small snag. Please try again in a moment."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-content">

      {/* WELCOME SECTION */}
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" />
            YOUR IDEAS. YOUR NEXT BIG MOVE.
          </div>

          <h1>
            Make your next move
            <br />
            <span>your best move.</span>
          </h1>

          <p>
            One intelligent workspace to build a business, find customers,
            create with AI and unlock new earning opportunities.
          </p>
        </div>

        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="art-core">
            <Activity size={43} />
          </div>

          <div className="art-float float-a">
            <TrendingUp size={18} />
            <span>Growth mindset</span>
          </div>

          <div className="art-float float-b">
            <Zap size={17} />
            <span>AI powered</span>
          </div>

          <div className="art-dot dot-a" />
          <div className="art-dot dot-b" />
        </div>
      </section>

      {/* AI CHATBOT */}
      <section className="assistant-section">
        <div className="assistant-heading">
          <div className="assistant-title-icon">
            <Bot size={19} />
          </div>

          <div>
            <h2>Meet your AI business partner</h2>
            <p>Think it through. Make a plan. Take action.</p>
          </div>

          <span className="live-chip">
            <i /> LIVE AI ASSISTANT
          </span>
        </div>

        <div className="chat-workspace">
          <div className="chat-main">

            <div className="chat-topline">
              <div className="assistant-mini-avatar">
                <Bot size={19} />
                <i />
              </div>

              <div>
                <b>AutoGrowthAI Assistant</b>
                <small>Business strategy · Marketing · Earning</small>
              </div>

              <div className="chat-top-actions">
                <span>
                  <span className="status-dot" /> Online
                </span>

                <button
                  title="New conversation"
                  onClick={() =>
                    setMessages([
                      {
                        role: "assistant",
                        text: "Fresh start! What would you like to work on today?"
                      }
                    ])
                  }
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            <div className="chat-messages" aria-live="polite">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`message-row ${message.role}`}
                >
                  <div className="message-avatar">
                    {message.role === "assistant"
                      ? <Sparkles size={14} />
                      : "U"}
                  </div>

                  <div className="message-bubble">
                    <small>
                      {message.role === "assistant"
                        ? "AUTOGROWTHAI"
                        : "YOU"}
                    </small>

                    <p>{message.text}</p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="message-row assistant">
                  <div className="message-avatar">
                    <Sparkles size={14} />
                  </div>

                  <div className="typing-bubble">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              )}
            </div>

            <div className="prompt-chips">
              {prompts.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                >
                  {prompt}
                  <ArrowUpRight size={13} />
                </button>
              ))}
            </div>

            <form
              className="chat-composer"
              onSubmit={e => {
                e.preventDefault();
                sendMessage();
              }}
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask anything about your business or next opportunity..."
              />

              <button
                type="button"
                className="composer-attach"
                title="Ideas"
                onClick={() =>
                  setInput("Help me find a business idea.")
                }
              >
                <Plus size={17} />
              </button>

              <button
                type="submit"
                className="send-button"
                disabled={!input.trim() || loading}
              >
                <Send size={17} />
              </button>
            </form>

            <div className="chat-footnote">
              <span>
                <Zap size={12} />
                AI can make mistakes. Review important business decisions.
              </span>
              <span>Press Enter to send</span>
            </div>

          </div>

          <aside className="chat-side">
            <div className="side-label">START WITH A GOAL</div>

            <button onClick={() => onNavigate("Business Analyzer")}>
              <span className="goal-icon goal-orange">
                <BarChart3 size={17} />
              </span>

              <span>
                <b>Grow my business</b>
                <small>Build a step-by-step plan</small>
              </span>

              <ChevronRight size={16} />
            </button>

            <button onClick={() => onNavigate("Client Finder")}>
              <span className="goal-icon goal-blue">
                <Target size={17} />
              </span>

              <span>
                <b>Get more clients</b>
                <small>Find and reach the right people</small>
              </span>

              <ChevronRight size={16} />
            </button>

            <button onClick={() => onNavigate("Student Earning")}>
              <span className="goal-icon goal-green">
                <Wallet size={17} />
              </span>

              <span>
                <b>Start earning</b>
                <small>Explore skill-based opportunities</small>
              </span>

              <ChevronRight size={16} />
            </button>

            <div className="side-trust">
              <div className="trust-avatars">
                <i>AI</i>
                <i>AG</i>
                <i>+</i>
              </div>

              <span>
                <b>One workspace.</b>
                <br />
                Many ways to move forward.
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* GROWTH TOOLS */}
      <section className="tools-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">YOUR GROWTH TOOLKIT</div>

            <h2>
              Everything you need to
              <span> move forward.</span>
            </h2>

            <p>
              Powerful tools, made simple enough to use from day one.
            </p>
          </div>

          <button
            className="text-link"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : "Explore all tools"}
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="tool-grid">
          {tools.map((tool, i) => {
            const Icon = tool.icon;

            return (
              <button
                className="tool-card"
                key={tool.title}
                onClick={() => onNavigate(tool.title)}
              >
                <div className={`tool-icon ${tool.color}`}>
                  <Icon size={21} />
                </div>

                <span className="tool-tag">{tool.tag}</span>

                <h3>{tool.title}</h3>
                <p>{tool.desc}</p>

                <span className="tool-open">
                  Explore tool <ArrowUpRight size={15} />
                </span>

                <span className="tool-number">
                  0{i + 1}
                </span>
              </button>
            );
          })}

          {expanded && (
            <>
              <button
                className="tool-card"
                onClick={() => onNavigate("AI Business Chat")}
              >
                <div className="tool-icon blue">
                  <MessageCircle size={21} />
                </div>

                <span className="tool-tag">ASK & LEARN</span>

                <h3>AI Business Chat</h3>

                <p>
                  Get practical answers to your business questions.
                </p>

                <span className="tool-open">
                  Explore tool <ArrowUpRight size={15} />
                </span>
              </button>

              <button
                className="tool-card"
                onClick={() => onNavigate("Pricing")}
              >
                <div className="tool-icon orange">
                  <FileText size={21} />
                </div>

                <span className="tool-tag">SIMPLE PLANS</span>

                <h3>Pricing</h3>

                <p>
                  Explore plans designed for every growth stage.
                </p>

                <span className="tool-open">
                  View plans <ArrowUpRight size={15} />
                </span>
              </button>
            </>
          )}
        </div>
      </section>

      {/* GROWTH ROADMAP */}
      <section className="path-section">
        <div className="path-copy">
          <div className="eyebrow">A CLEARER WAY TO START</div>

          <h2>
            From “I have an idea”
            <br />
            to <span>“I’m making progress.”</span>
          </h2>

          <p>
            You don’t need to figure everything out at once.
            Start with one goal. AutoGrowthAI helps you break it
            into smaller, achievable steps.
          </p>

          <button
            className="primary-button"
            onClick={() => onNavigate("Business Analyzer")}
          >
            Build my growth plan <ArrowRight size={16} />
          </button>
        </div>

        <div className="path-steps">
          <div className="path-line" />

          {[
            {
              n: "01",
              title: "Understand",
              desc: "Know your idea, audience and opportunity.",
              icon: MousePointer2
            },
            {
              n: "02",
              title: "Build",
              desc: "Create your brand, website and content.",
              icon: Globe2
            },
            {
              n: "03",
              title: "Reach",
              desc: "Connect with relevant customers.",
              icon: Users
            },
            {
              n: "04",
              title: "Grow",
              desc: "Measure results and improve every week.",
              icon: TrendingUp
            }
          ].map(step => {
            const Icon = step.icon;

            return (
              <div className="path-step" key={step.n}>
                <div className="step-icon">
                  <Icon size={17} />
                </div>

                <div>
                  <small>STEP {step.n}</small>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>

                <Check className="step-check" size={16} />
              </div>
            );
          })}
        </div>
      </section>

      {/* AUDIENCE SECTION */}
      <section className="audience-strip">

        <div>
          <div className="audience-icon">
            <Users size={20} />
          </div>

          <div>
            <b>For learners & young creators</b>
            <p>
              Explore age-appropriate learning and supervised earning pathways.
            </p>
          </div>
        </div>

        <div>
          <div className="audience-icon orange-bg">
            <TrendingUp size={20} />
          </div>

          <div>
            <b>For freelancers & professionals</b>
            <p>
              Build your pipeline, strengthen your offer and grow sustainably.
            </p>
          </div>
        </div>

        <div>
          <div className="audience-icon blue-bg">
            <BriefcaseIcon />
          </div>

          <div>
            <b>For business owners</b>
            <p>
              Make informed decisions and build a stronger customer engine.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}

function BriefcaseIcon() {
  return <Globe2 size={20} />;
}
