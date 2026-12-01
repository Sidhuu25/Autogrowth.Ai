import { useState } from "react";
import {
  Activity, ArrowUpRight, BarChart3, Bot, BriefcaseBusiness, ChevronDown,
  CircleHelp, Command, CreditCard, FileVideo, Globe2, LayoutDashboard,
  Menu, MessageSquareText, Search, Settings2, Sparkles, Target, Users, Wallet, X
} from "lucide-react";
import Home from "./pages/Home";
import VoiceGuide from "./components/VoiceGuide";

const navGroups = [
  { title: "WORKSPACE", items: [
    { name: "Overview", icon: LayoutDashboard },
    { name: "AI Business Chat", icon: Bot, badge: "AI" },
    { name: "Business Analyzer", icon: BarChart3 },
    { name: "Website Builder", icon: Globe2 },
    { name: "Content Studio", icon: FileVideo }
  ]},
  { title: "GROWTH & EARNING", items: [
    { name: "Client Finder", icon: Target },
    { name: "Student Earning", icon: Wallet },
    { name: "Pricing", icon: CreditCard }
  ]}
];

export default function App() {
  const [page, setPage] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pageForGuide = page === "Overview" ? "Home" : page;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-symbol"><Activity size={21}/></div>
          <div><div className="brand-name">AutoGrowth<span>AI</span></div><div className="brand-caption">GROW WITH INTELLIGENCE</div></div>
          <button className="mobile-close icon-button" onClick={() => setMobileOpen(false)}><X size={18}/></button>
        </div>
        <button className="workspace-switch"><div className="workspace-icon">AG</div><span><b>My Workspace</b><small>Personal account</small></span><ChevronDown size={15}/></button>
        <div className="sidebar-search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tools..." /><kbd>⌘ K</kbd></div>
        <nav className="nav-area">
          {navGroups.map(group => {
            const filtered = group.items.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
            return filtered.length ? <div className="nav-group" key={group.title}><p className="nav-heading">{group.title}</p>{filtered.map(item => {
              const Icon = item.icon;
              return <button key={item.name} onClick={() => { setPage(item.name); setMobileOpen(false); }} className={`nav-item ${page === item.name ? "active" : ""}`}><Icon size={18}/><span>{item.name}</span>{item.badge && <em>{item.badge}</em>}</button>;
            })}</div> : null;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Your AI guide is always here to help you get started.</p><button onClick={() => document.querySelector(".guide-launcher")?.click()}>Talk to AI guide <ArrowUpRight size={14}/></button></div>
          <button className="profile-row"><div className="profile-avatar">U</div><span><b>Your account</b><small>Free demo plan</small></span><Settings2 size={17}/></button>
        </div>
      </aside>
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div></div>
          <div className="topbar-right"><div className="system-pill"><span className="status-dot"/> All systems normal</div><button className="topbar-ai" onClick={() => setPage("AI Business Chat")}><Sparkles size={16}/> Ask AutoGrowthAI</button><div className="topbar-avatar">U</div></div>
        </header>
        {page === "Overview" ? <Home onNavigate={setPage}/> : <ComingSoon page={page} onHome={() => setPage("Overview")}/>}
        <footer className="app-footer"><span>© 2026 AutoGrowthAI</span><span>Build smarter. Grow faster. <span className="footer-orange">Earn better.</span></span><span>Made for ambitious people <Sparkles size={12}/></span></footer>
      </main>
      <VoiceGuide page={pageForGuide}/>
    </div>
  );
}

function ComingSoon({ page, onHome }) {
  const descriptions = {
    "AI Business Chat": "Your intelligent business consultant for ideas, strategy, marketing and growth.",
    "Business Analyzer": "Turn your business details into a practical growth roadmap and investment priorities.",
    "Website Builder": "Plan a professional, mobile-first and SEO-ready website for your business.",
    "Content Studio": "Create campaign concepts, poster directions and faceless video scripts from one brief.",
    "Client Finder": "Research relevant prospects and prepare thoughtful, personalised outreach.",
    "Student Earning": "Explore skill-based tasks, daily activity and transparent commission tracking.",
    "Pricing": "Compare the demo plans and see which tools are intended for each stage."
  };
  return <section className="coming-wrap"><div className="coming-card"><div className="coming-icon"><Command size={25}/></div><span className="eyebrow">AUTO GROWTH WORKSPACE</span><h1>{page}</h1><p>{descriptions[page] || "Your next step towards smarter growth starts here."}</p><div className="coming-points"><span><Sparkles size={15}/> AI-powered workflow</span><span><Users size={15}/> Built for real people</span><span><BriefcaseBusiness size={15}/> Business-first tools</span></div><button className="primary-button" onClick={onHome}>Back to overview <ArrowUpRight size={16}/></button><small>This page is part of the planned multi-page build. The overview and AI guide are interactive in this first delivery.</small></div></section>;
}
