/*
 * AutoGrowthAI AI service.
 * The browser demo uses useful local responses. For production, create a server-side
 * endpoint (for example /api/ai) and keep Gemini/Groq/OpenRouter keys on that server.
 * Never ship provider secrets in Vite variables or localStorage.
 */

const CACHE_PREFIX = "autogrowthai:v1:";
const CACHE_TTL = 1000 * 60 * 30;

function cacheGet(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const item = JSON.parse(raw);
    if (Date.now() - item.time > CACHE_TTL) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return item.value;
  } catch { return null; }
}
function cacheSet(key, value) {
  try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ time: Date.now(), value })); }
  catch { /* Storage can be unavailable or full; app still works. */ }
}
const hash = (value) => {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = Math.imul(31, h) + value.charCodeAt(i) | 0;
  return String(h);
};

const advice = [
  "Start with one clearly defined customer group. Interview 5–10 potential customers before spending heavily on ads.",
  "Build a simple offer with one measurable outcome. Show proof, a clear price range and a low-friction next step.",
  "Prioritise customer acquisition before expanding the team. Track leads, replies, meetings and paid conversions weekly.",
  "Keep a 30-day experiment budget. Test one channel at a time so you know what is creating results.",
  "Create a repeatable delivery process: onboarding checklist, milestones, quality review and a follow-up request for referrals."
];

export async function askBusinessAI({ message, history = [], language = "auto", context = {} }) {
  const clean = String(message || "").trim();
  if (!clean) return "Tell me a little about your goal and I’ll help you plan the next step.";
  const cacheKey = hash(JSON.stringify({ clean, language, context }));
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  // Optional production backend. It should implement provider waterfall server-side.
  if (import.meta.env.VITE_AI_API_URL) {
    try {
      const response = await fetch(import.meta.env.VITE_AI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, history: history.slice(-12), language, context })
      });
      if (!response.ok) throw new Error(`AI service returned ${response.status}`);
      const data = await response.json();
      const answer = data.answer || data.message;
      if (answer) { cacheSet(cacheKey, answer); return answer; }
    } catch (error) {
      console.warn("Remote AI unavailable; using demo advisor.", error);
    }
  }

  const lower = clean.toLowerCase();
  let response;
  if (/hello|hi\b|hey|namaste|नमस्ते/.test(lower)) {
    response = "Hello! Welcome to AutoGrowthAI. 👋 Main aapka business growth partner hoon. Aap business start karna chahte hain, existing business grow karna chahte hain, ya clients lana chahte hain?";
  } else if (/client|lead|customer|ग्राहक/.test(lower)) {
    response = "Client acquisition ke liye pehle ideal customer define karein.\\n\\n1. Ek niche choose karein.\\n2. 20 relevant businesses ki verified list banayein.\\n3. Har business ke liye personalised observation likhein.\\n4. Helpful, short message bhejein—spam nahi.\\n5. Follow-up ko 3–4 din baad respectful rakhein.\\n\\nAaj ka practical target: 10 quality prospects, 5 personalised messages, aur sab replies ko CRM mein track karna.";
  } else if (/invest|budget|money|पैसा/.test(lower)) {
    response = "Budget ko pehle learning, product quality aur customer validation mein lagayein. Ek safe starting split ho sakta hai: 40% delivery/product, 30% customer research & outreach, 20% tools, 10% contingency. Ye sample framework hai—actual split aapke business, cash flow aur risk par depend karega.";
  } else if (/website|seo|site/.test(lower)) {
    response = "A strong business website needs a clear offer, fast mobile experience, trust proof, one primary CTA, relevant service pages and local SEO basics. Pehle customer aur target location clear karein; phir keyword research aur page structure banayein.";
  } else {
    const pick = advice[Math.abs(hash(clean).split("").reduce((a, c) => a + c.charCodeAt(0), 0)) % advice.length];
    response = `Here’s how I’d approach this: ${pick}\\n\\nTo make the plan specific, define your target customer, current stage, location and monthly budget. I can then turn it into a practical 30-day action plan.`;
  }
  cacheSet(cacheKey, response);
  return response;
}

export async function analyzeBusiness(input = {}) {
  const { name = "Your business", industry = "Service", stage = "Idea", budget = "Low", city = "Your city" } = input;
  return {
    title: `${name} — growth snapshot`,
    positioning: `Position ${name} for a specific ${industry.toLowerCase()} customer segment in ${city}.`,
    priorities: [
      { label: "Validate the offer", share: 35, detail: "Talk to 10 potential customers and confirm the problem." },
      { label: "Build trust assets", share: 25, detail: "Create a clear landing page, portfolio and proof." },
      { label: "Acquire first customers", share: 30, detail: "Use targeted outreach, referrals and local partnerships." },
      { label: "Measure & improve", share: 10, detail: "Review lead-to-customer conversion every week." }
    ],
    actions: [
      "Define one ideal customer profile and one core offer.",
      "Interview five potential customers before committing the full budget.",
      "Create a mobile-first landing page with one clear call to action.",
      "Run a 14-day outreach test and record every response.",
      `Review results weekly and adjust spending to match the ${budget.toLowerCase()} budget.`
    ],
    note: `Demo analysis for ${stage.toLowerCase()} stage. Validate financial, legal and market assumptions before investing.`
  };
}

export async function generateContentBrief(prompt, type = "campaign") {
  const subject = String(prompt || "your business").trim();
  return {
    title: subject.slice(0, 64),
    headline: `Grow your business with ${subject}`,
    subheadline: "A smarter way to attract the right customers.",
    caption: `Looking to grow? Discover how ${subject} can help. Message us to learn more.`,
    videoScenes: ["The customer problem", "Your simple solution", "The key benefit", "A clear call to action"],
    type
  };
}

export const demoLeads = [
  { id: 1, business: "Urban Brew Cafe", category: "Cafe", need: "Website", city: "Your city", status: "New" },
  { id: 2, business: "BrightPath Academy", category: "Education", need: "Social media", city: "Your city", status: "New" },
  { id: 3, business: "FitCore Studio", category: "Fitness", need: "Video content", city: "Your city", status: "New" },
  { id: 4, business: "Bloom & Co.", category: "Retail", need: "Product posters", city: "Your city", status: "New" },
  { id: 5, business: "Northstar Realty", category: "Real estate", need: "Lead generation", city: "Your city", status: "New" }
];