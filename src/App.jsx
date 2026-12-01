
import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  ChevronDown,
  CircleHelp,
  Command,
  CreditCard,
  FileVideo,
  Globe2,
  LayoutDashboard,
  Menu,
  Search,
  Settings2,
  Sparkles,
  Target,
  Users,
  Wallet,
  X
} from "lucide-react";

import Home from "./pages/Home";
import VoiceGuide from "./components/VoiceGuide";

const navGroups = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Overview", icon: LayoutDashboard },
      { name: "AI Business Chat", icon: Sparkles, badge: "AI" },
      { name: "Business Analyzer", icon: BarChart3 },
      { name: "Website Builder", icon: Globe2 },
      { name: "Content Studio", icon: FileVideo }
    ]
  },
  {
    title: "GROWTH & EARNING",
    items: [
      { name: "Client Finder", icon: Target },
      { name: "Student Earning", icon: Wallet },
      { name: "Pricing", icon: CreditCard }
    ]
  }
];

export default function App() {
  const [page, setPage] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const pageForGuide =
    page === "Overview" ? "Home" : page;

  const navigate = (destination) => {
    setPage(destination);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <button
          className="mobile-scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`sidebar ${
          mobileOpen ? "sidebar-open" : ""
        }`}
      >

        <div className="brand-lockup">

          <div className="brand-symbol">
            <Activity size={22} />
          </div>

          <div>
            <div className="brand-name">
              AutoGrowth<span>AI</span>
            </div>

            <div className="brand-caption">
              GROW WITH INTELLIGENCE
            </div>
          </div>

          <button
            className="mobile-close icon-button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>

        </div>

        {/* WORKSPACE */}
        <button className="workspace-switch">
          <div className="workspace-icon">AG</div>

          <span>
            <b>My Workspace</b>
            <small>Personal account</small>
          </span>

          <ChevronDown size={16} />
        </button>

        {/* SEARCH */}
        <div className="sidebar-search">
          <Search size={16} />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools..."
          />

          <kbd>⌘ K</kbd>
        </div>

        {/* NAVIGATION */}
        <nav className="nav-area">

          {navGroups.map((group) => {

            const filtered = group.items.filter((item) =>
              item.name
                .toLowerCase()
                .includes(query.toLowerCase())
            );

            if (!filtered.length) return null;

            return (
              <div className="nav-group" key={group.title}>

                <p className="nav-heading">
                  {group.title}
                </p>

                {filtered.map((item) => {

                  const Icon = item.icon;

                  return (
                    <button
                      key={item.name}
                      onClick={() => navigate(item.name)}
                      className={`nav-item ${
                        page === item.name ? "active" : ""
                      }`}
                    >
                      <Icon size={18} />

                      <span>{item.name}</span>

                      {item.badge && (
                        <em>{item.badge}</em>
                      )}
                    </button>
                  );

                })}

              </div>
            );

          })}

          {query &&
            !navGroups.some((group) =>
              group.items.some((item) =>
                item.name.toLowerCase().includes(query.toLowerCase())
              )
            ) && (
              <p className="search-empty">
                No tools found.
              </p>
            )}

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="sidebar-bottom">

          <div className="help-card">

            <div className="help-icon">
              <CircleHelp size={18} />
            </div>

            <b>Need a hand?</b>

            <p>
              Your AI guide is always here to help
              you get started.
            </p>

            <button
              onClick={() =>
                document
                  .querySelector(".guide-launcher")
                  ?.click()
              }
            >
              Talk to AI guide
              <ArrowUpRight size={14} />
            </button>

          </div>

          <button className="profile-row">

            <div className="profile-avatar">U</div>

            <span>
              <b>Your account</b>
              <small>Free demo plan</small>
            </span>

            <Settings2 size={18} />

          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-area">

        {/* TOPBAR */}
        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu icon-button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              Workspace
              <span>/</span>
              <b>{page}</b>
            </div>

          </div>

          <div className="topbar-right">

            <div className="system-pill">
              <span className="status-dot" />
              All systems normal
            </div>

            <button
              className="topbar-ai"
              onClick={() => navigate("AI Business Chat")}
            >
              <Sparkles size={16} />
              Ask AutoGrowthAI
            </button>

            <div className="topbar-avatar">
              U
            </div>

          </div>

        </header>

        {/* PAGE ROUTING */}
        <div className="page-transition" key={page}>

          {page === "Overview" ? (
            <Home onNavigate={navigate} />
          ) : (
            <ComingSoon
              page={page}
              onHome={() => navigate("Overview")}
            />
          )}

        </div>

        {/* FOOTER */}
        <footer className="app-footer">

          <span>
            © 2026 AutoGrowthAi
          </span>

          <span>
            Build smarter.
            Grow faster.
            <span className="footer-orange">
              {" "}Earn better.
            </span>
          </span>

          <span>
            Made for ambitious people
            <Sparkles size={12} />
          </span>

        </footer>

      </main>

      {/* GLOBAL AI GUIDE */}
      <VoiceGuide page={pageForGuide} />

    </div>
  );
}


/* OTHER PAGE PLACEHOLDER */

function ComingSoon({ page, onHome }) {

  const descriptions = {

    "AI Business Chat":
      "Your intelligent AI business consultant. Ask questions, explore ideas and get practical growth strategies.",

    "Business Analyzer":
      "Analyse your business idea, discover investment priorities and build your personalised growth roadmap.",

    "Website Builder":
      "Create professional, mobile-friendly and SEO-optimised business websites with AI.",

    "Content Studio":
      "Generate promotional posters, professional AI videos and social media content.",

    "Client Finder":
      "Discover relevant prospects and create personalised messages for your potential clients.",

    "Student Earning":
      "Explore skill-based opportunities, daily tasks, client acquisition and commission tracking.",

    "Pricing":
      "Explore AutoGrowthAi demo packages and choose the right plan for your business."
  };

  return (

    <section className="coming-wrap">

      <div className="coming-card">

        <div className="coming-icon">
          <Command size={26} />
        </div>

        <span className="eyebrow">
          AUTOGROWTHAI WORKSPACE
        </span>

        <h1>{page}</h1>

        <p>
          {descriptions[page] ||
            "Your next step towards smarter business growth starts here."}
        </p>

        <div className="coming-points">

          <span>
            <Sparkles size={15} />
            AI-powered workflow
          </span>

          <span>
            <Users size={15} />
            Built for real people
          </span>

          <span>
            <BriefcaseBusiness size={15} />
            Business-first tools
          </span>

        </div>

        <button
          className="primary-button"
          onClick={onHome}
        >
          Back to overview
          <ArrowUpRight size={16} />
        </button>

        <small>
          This section is awaiting its dedicated
          feature implementation.
        </small>

      </div>

    </section>

  );
}
