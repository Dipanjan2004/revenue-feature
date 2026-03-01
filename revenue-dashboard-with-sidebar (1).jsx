import { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS — matched to Vibe Engine AI sidebar
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  // Sidebar
  sidebarBg: "#0c0d10",
  sidebarBorder: "rgba(255,255,255,0.06)",
  sidebarHover: "rgba(255,255,255,0.04)",
  activeItemBg: "rgba(255,255,255,0.06)",
  activeBorder: "#e8a040",  // amber/orange left border on active item
  cyan: "#2dd4bf",          // Switch Org + accent
  sectionLabel: "#6b7280",
  itemText: "#9ca3af",
  itemTextActive: "#e5e7eb",

  // Main content area
  bg: "#07080a", bgRaised: "#0d0f14", bgCard: "#111318", bgHover: "#161a22",
  border: "rgba(255,255,255,0.06)", borderLit: "rgba(255,255,255,0.12)",
  green: "#3dffc0", greenDim: "rgba(61,255,192,0.1)", greenGlow: "rgba(61,255,192,0.25)",
  amber: "#f5c842", amberDim: "rgba(245,200,66,0.1)",
  red: "#ff5f5f", redDim: "rgba(255,95,95,0.1)",
  indigo: "#818cf8", indigoDim: "rgba(129,140,248,0.1)",
  cyanBright: "#22d3ee", cyanDim: "rgba(34,211,238,0.1)",
  purple: "#a78bfa",
  head: "#eef0f5", body: "#7a8494", dim: "#2e3545",
  blue: "#60a5fa", blueDim: "rgba(96,165,250,0.12)",
};

const mono = "'JetBrains Mono', 'Fira Code', monospace";
const display = "'Barlow Condensed', sans-serif";
const sans = "'Inter', -apple-system, sans-serif";

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────
const KPI = [
  { label: "Actual Revenue", value: "$72,847", sub: "+14.3% vs last 30d", delta: 14.3, color: C.green, icon: "◈" },
  { label: "Projected Revenue", value: "$145,800", sub: "+8.7% with GSC data", delta: 8.7, color: C.indigo, icon: "◎" },
  { label: "AI Visibility Score", value: "67/100", sub: "+4 pts this month", delta: 4, color: C.cyanBright, icon: "◆" },
  { label: "Revenue Opportunity Gap", value: "$31,920", sub: "vs top competitor", delta: -1, color: C.amber, icon: "▲" },
];

const TOP_QUERIES = [
  { query: "best AI CRM software for small business", intent: "Commercial", llms: { chatgpt: true, perplexity: true, gemini: true, claude: false }, sessions: 847, conversions: 23, attrRev: 8625, estRev: 17250, share: 9.5, gscClicks: 780, gscImpr: 12450, ctr: 6.3, pos: 8.2 },
  { query: "ai powered customer support tools 2026", intent: "Commercial", llms: { chatgpt: true, perplexity: true, gemini: false, claude: true }, sessions: 623, conversions: 18, attrRev: 6750, estRev: 13500, share: 7.4, gscClicks: 540, gscImpr: 9800, ctr: 5.5, pos: 6.1 },
  { query: "enterprise CRM pricing comparison", intent: "Transactional", llms: { chatgpt: true, perplexity: false, gemini: true, claude: false }, sessions: 512, conversions: 15, attrRev: 5625, estRev: 11250, share: 6.2, gscClicks: 420, gscImpr: 8200, ctr: 5.1, pos: 11.4 },
  { query: "CRM automation features for ecommerce", intent: "Informational", llms: { chatgpt: true, perplexity: true, gemini: true, claude: true }, sessions: 445, conversions: 12, attrRev: 4500, estRev: 9000, share: 4.9, gscClicks: 380, gscImpr: 7600, ctr: 5.0, pos: 9.7 },
  { query: "how to increase AI search visibility", intent: "Informational", llms: { chatgpt: true, perplexity: true, gemini: false, claude: true }, sessions: 398, conversions: 11, attrRev: 4125, estRev: 8250, share: 4.5, gscClicks: 310, gscImpr: 6200, ctr: 5.0, pos: 7.3 },
  { query: "top rated CRM platforms for startups", intent: "Commercial", llms: { chatgpt: true, perplexity: true, gemini: true, claude: false }, sessions: 356, conversions: 9, attrRev: 3375, estRev: 6750, share: 3.7, gscClicks: 290, gscImpr: 5800, ctr: 5.0, pos: 12.1 },
  { query: "AI chatbot integration for sales teams", intent: "Commercial", llms: { chatgpt: false, perplexity: true, gemini: true, claude: true }, sessions: 312, conversions: 8, attrRev: 3000, estRev: 6000, share: 3.3, gscClicks: 260, gscImpr: 5200, ctr: 5.0, pos: 10.5 },
  { query: "best lead scoring software AI", intent: "Transactional", llms: { chatgpt: true, perplexity: false, gemini: true, claude: false }, sessions: 289, conversions: 7, attrRev: 2625, estRev: 5250, share: 2.9, gscClicks: 240, gscImpr: 4800, ctr: 5.0, pos: 14.2 },
];

const COMPETITORS = [
  { rank: 1, brand: "Crestwood Living", attrRev: 88700, estRev: 177400, visibility: 82, coverage: 74, delta: 0 },
  { rank: 2, brand: "Arcadia Home", attrRev: 88100, estRev: 165100, visibility: 74, coverage: 67, delta: 0 },
  { rank: 3, brand: "Lumex Home", isYou: true, attrRev: 72800, estRev: 145800, visibility: 67, coverage: 100, delta: 1 },
  { rank: 4, brand: "NovaBuild Co", attrRev: 61200, estRev: 122400, visibility: 58, coverage: 62, delta: -1 },
  { rank: 5, brand: "Pinnacle Interiors", attrRev: 48500, estRev: 97000, visibility: 51, coverage: 55, delta: 0 },
  { rank: 6, brand: "Urban Craft Homes", attrRev: 35200, estRev: 70400, visibility: 43, coverage: 48, delta: 2 },
];

const AI_SOURCES = [
  { platform: "ChatGPT", sessions: 1850, conv: 124, rev: 46500, rate: 6.7, aov: 375, perSession: 25.14, vis: 78, color: "#10a37f", pct: 54 },
  { platform: "Perplexity", sessions: 890, conv: 89, rev: 28400, rate: 10.0, aov: 319, perSession: 31.91, vis: 65, color: "#20b2aa", pct: 28 },
  { platform: "Gemini", sessions: 420, conv: 18, rev: 6750, rate: 4.3, aov: 375, perSession: 16.07, vis: 42, color: "#4285f4", pct: 11 },
  { platform: "Claude", sessions: 240, conv: 12, rev: 4500, rate: 5.0, aov: 375, perSession: 18.75, vis: 38, color: "#d4a574", pct: 7 },
];

const AI_PLATFORM_QUERIES = {
  ChatGPT: {
    color: "#10a37f",
    queries: [
      { query: "best AI CRM software for small business", sessions: 412, conv: 14, rev: 5250, rate: 3.4, trend: "up", rank: 1 },
      { query: "enterprise CRM pricing comparison", sessions: 308, conv: 10, rev: 3750, rate: 3.2, trend: "up", rank: 2 },
      { query: "CRM automation features for ecommerce", sessions: 267, conv: 8, rev: 3000, rate: 3.0, trend: "flat", rank: 3 },
      { query: "top rated CRM platforms for startups", sessions: 224, conv: 6, rev: 2250, rate: 2.7, trend: "up", rank: 4 },
      { query: "how to increase AI search visibility", sessions: 189, conv: 5, rev: 1875, rate: 2.6, trend: "down", rank: 5 },
    ],
  },
  Perplexity: {
    color: "#20b2aa",
    queries: [
      { query: "ai powered customer support tools 2026", sessions: 198, conv: 22, rev: 7018, rate: 11.1, trend: "up", rank: 1 },
      { query: "best AI CRM software for small business", sessions: 167, conv: 18, rev: 5742, rate: 10.8, trend: "up", rank: 2 },
      { query: "CRM automation features for ecommerce", sessions: 142, conv: 14, rev: 4466, rate: 9.9, trend: "up", rank: 3 },
      { query: "AI chatbot integration for sales teams", sessions: 118, conv: 11, rev: 3509, rate: 9.3, trend: "flat", rank: 4 },
      { query: "how to increase AI search visibility", sessions: 95, conv: 9, rev: 2871, rate: 9.5, trend: "up", rank: 5 },
    ],
  },
  Gemini: {
    color: "#4285f4",
    queries: [
      { query: "best AI CRM software for small business", sessions: 98, conv: 4, rev: 1500, rate: 4.1, trend: "up", rank: 1 },
      { query: "enterprise CRM pricing comparison", sessions: 82, conv: 3, rev: 1125, rate: 3.7, trend: "flat", rank: 2 },
      { query: "CRM automation features for ecommerce", sessions: 71, conv: 3, rev: 1125, rate: 4.2, trend: "up", rank: 3 },
      { query: "top rated CRM platforms for startups", sessions: 64, conv: 2, rev: 750, rate: 3.1, trend: "down", rank: 4 },
      { query: "best lead scoring software AI", sessions: 52, conv: 2, rev: 750, rate: 3.8, trend: "flat", rank: 5 },
    ],
  },
  Claude: {
    color: "#d4a574",
    queries: [
      { query: "ai powered customer support tools 2026", sessions: 72, conv: 4, rev: 1500, rate: 5.6, trend: "up", rank: 1 },
      { query: "CRM automation features for ecommerce", sessions: 58, conv: 3, rev: 1125, rate: 5.2, trend: "up", rank: 2 },
      { query: "how to increase AI search visibility", sessions: 46, conv: 2, rev: 750, rate: 4.3, trend: "flat", rank: 3 },
      { query: "AI chatbot integration for sales teams", sessions: 38, conv: 2, rev: 750, rate: 5.3, trend: "up", rank: 4 },
      { query: "best lead scoring software AI", sessions: 26, conv: 1, rev: 375, rate: 3.8, trend: "flat", rank: 5 },
    ],
  },
};

const OPPORTUNITY_QUERIES = [
  { query: "ai-powered crm features", impressions: 18200, ctr: 1.3, position: 14.2, targetPos: "3-5", currentRev: 850, potentialRev: 4200 },
  { query: "automated sales pipeline software", impressions: 15600, ctr: 1.8, position: 16.7, targetPos: "5-8", currentRev: 620, potentialRev: 3800 },
  { query: "crm with ai recommendations", impressions: 12400, ctr: 2.1, position: 12.3, targetPos: "3-5", currentRev: 940, potentialRev: 3200 },
  { query: "best customer data platform AI", impressions: 11800, ctr: 1.5, position: 18.4, targetPos: "5-8", currentRev: 380, potentialRev: 2900 },
];

const REVENUE_TREND = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  actual: Math.round(1800 + Math.sin(i * 0.3) * 400 + i * 35 + (Math.sin(i * 1.7) * 100 + 100)),
  projected: Math.round(3600 + Math.sin(i * 0.3) * 700 + i * 60 + (Math.sin(i * 1.3) * 150 + 150)),
  dark: Math.round(1800 + Math.sin(i * 0.3) * 350 + i * 25 + (Math.sin(i * 2.1) * 80 + 80)),
}));
const FORECAST = Array.from({ length: 30 }, (_, i) => ({
  day: 31 + i,
  actual: Math.round(2800 + i * 40 + (Math.sin(i * 1.5) * 150 + 150)),
  projected: Math.round(5400 + i * 70 + (Math.sin(i * 1.1) * 200 + 200)),
  dark: Math.round(2600 + i * 30 + (Math.sin(i * 1.8) * 100 + 100)),
}));

// ─────────────────────────────────────────────────────────────────────────────
// NEW FEATURE DATA
// ─────────────────────────────────────────────────────────────────────────────

// 1. AI vs Organic Revenue Split
const AI_VS_ORGANIC = {
  ai: { sessions: 3400, conversions: 243, revenue: 86150, convRate: 7.1, aov: 355, avgSessionDuration: "4:12", bounceRate: 32 },
  organic: { sessions: 18200, conversions: 546, revenue: 163800, convRate: 3.0, aov: 300, avgSessionDuration: "2:48", bounceRate: 51 },
  trend: Array.from({ length: 12 }, (_, i) => ({
    month: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"][i],
    aiRev: Math.round(4200 + i * 820 + Math.sin(i * 0.8) * 1200 + Math.random() * 500),
    orgRev: Math.round(12000 + i * 300 + Math.sin(i * 0.5) * 1500 + Math.random() * 800),
  })),
};

// 2. Landing Page Performance (Blogs)
const LANDING_PAGES = [
  { url: "/blog/best-ai-crm-tools-2026", title: "Best AI CRM Tools in 2026", type: "Blog", queries: 14, clicks: 2840, sessions: 3120, conversions: 89, revenue: 33375, convRate: 2.9, aiVisible: true, vibeScore: 82, generated: true, publishDate: "Jan 12", trend: "up" },
  { url: "/blog/crm-automation-guide", title: "Complete CRM Automation Guide", type: "Blog", queries: 11, clicks: 1960, sessions: 2180, conversions: 52, revenue: 19500, convRate: 2.4, aiVisible: true, vibeScore: 74, generated: true, publishDate: "Jan 28", trend: "up" },
  { url: "/pricing", title: "Pricing Page", type: "Core", queries: 4, clicks: 1420, sessions: 1680, conversions: 118, revenue: 44250, convRate: 7.0, aiVisible: false, vibeScore: 45, generated: false, publishDate: null, trend: "flat" },
  { url: "/blog/ai-customer-support-future", title: "Future of AI Customer Support", type: "Blog", queries: 9, clicks: 1580, sessions: 1740, conversions: 41, revenue: 15375, convRate: 2.4, aiVisible: true, vibeScore: 68, generated: true, publishDate: "Feb 5", trend: "up" },
  { url: "/product/features", title: "Product Features", type: "Core", queries: 6, clicks: 980, sessions: 1240, conversions: 62, revenue: 23250, convRate: 5.0, aiVisible: true, vibeScore: 58, generated: false, publishDate: null, trend: "flat" },
  { url: "/blog/lead-scoring-ai-explained", title: "Lead Scoring with AI Explained", type: "Blog", queries: 7, clicks: 1120, sessions: 1280, conversions: 28, revenue: 10500, convRate: 2.2, aiVisible: false, vibeScore: 38, generated: true, publishDate: "Feb 18", trend: "down" },
  { url: "/blog/crm-vs-cdp-comparison", title: "CRM vs CDP: Full Comparison", type: "Blog", queries: 8, clicks: 890, sessions: 1020, conversions: 22, revenue: 8250, convRate: 2.2, aiVisible: true, vibeScore: 61, generated: true, publishDate: "Feb 24", trend: "up" },
  { url: "/demo", title: "Book a Demo", type: "Core", queries: 2, clicks: 640, sessions: 820, conversions: 98, revenue: 36750, convRate: 12.0, aiVisible: false, vibeScore: 32, generated: false, publishDate: null, trend: "up" },
];

// 3. Query-to-Conversion Funnel
const FUNNEL_QUERIES = [
  { query: "best AI CRM software", impressions: 42000, clicks: 2940, sessions: 3120, conversions: 89, revenue: 33375, ctr: 7.0, clickToSess: 94.2, sessToConv: 2.9 },
  { query: "ai powered customer support tools", impressions: 28400, clicks: 1704, sessions: 1840, conversions: 52, revenue: 19500, ctr: 6.0, clickToSess: 92.6, sessToConv: 2.8 },
  { query: "enterprise CRM pricing", impressions: 18600, clicks: 949, sessions: 1020, conversions: 45, revenue: 16875, ctr: 5.1, clickToSess: 93.0, sessToConv: 4.4 },
  { query: "CRM automation features", impressions: 15200, clicks: 760, sessions: 840, conversions: 22, revenue: 8250, ctr: 5.0, clickToSess: 90.5, sessToConv: 2.6 },
  { query: "ai-powered crm features", impressions: 18200, clicks: 237, sessions: 260, conversions: 4, revenue: 1500, ctr: 1.3, clickToSess: 91.2, sessToConv: 1.5 },
];

// 4. Content Gap Analysis
const CONTENT_GAPS = [
  { query: "ai crm for real estate agents", compBrand: "Crestwood Living", compVis: 78, yourVis: 0, estVolume: 8400, estRevenue: 4200, difficulty: "Medium", hasContent: false, priority: "High" },
  { query: "automated follow up email crm", compBrand: "Arcadia Home", compVis: 72, yourVis: 0, estVolume: 12200, estRevenue: 6100, difficulty: "Low", hasContent: false, priority: "High" },
  { query: "best crm for saas startups 2026", compBrand: "Crestwood Living", compVis: 68, yourVis: 12, estVolume: 9800, estRevenue: 3920, difficulty: "Medium", hasContent: true, priority: "Medium" },
  { query: "crm with whatsapp integration", compBrand: "NovaBuild Co", compVis: 65, yourVis: 0, estVolume: 14600, estRevenue: 5840, difficulty: "Low", hasContent: false, priority: "High" },
  { query: "ai sales forecasting tools", compBrand: "Arcadia Home", compVis: 74, yourVis: 8, estVolume: 7200, estRevenue: 2880, difficulty: "High", hasContent: true, priority: "Medium" },
  { query: "customer data platform vs crm", compBrand: "Crestwood Living", compVis: 80, yourVis: 0, estVolume: 11400, estRevenue: 5700, difficulty: "Medium", hasContent: false, priority: "High" },
  { query: "crm pipeline management automation", compBrand: "Pinnacle Interiors", compVis: 58, yourVis: 0, estVolume: 6800, estRevenue: 2720, difficulty: "Low", hasContent: false, priority: "Medium" },
  { query: "ai email personalization crm", compBrand: "Arcadia Home", compVis: 70, yourVis: 5, estVolume: 5400, estRevenue: 2160, difficulty: "Medium", hasContent: false, priority: "Low" },
];

// 5. Decay Alerts / Dropping Queries
const DECAY_ALERTS = [
  { query: "best lead scoring software AI", prevPos: 8.4, currPos: 14.2, posDelta: -5.8, prevRev: 5250, currRev: 2625, revDelta: -2625, prevClicks: 480, currClicks: 240, daysSinceDecay: 12, severity: "critical", cause: "Competitor new content" },
  { query: "top rated CRM platforms for startups", prevPos: 7.1, currPos: 12.1, posDelta: -5.0, prevRev: 4500, currRev: 3375, revDelta: -1125, prevClicks: 420, currClicks: 290, daysSinceDecay: 8, severity: "warning", cause: "Algorithm update" },
  { query: "ai chatbot integration for sales", prevPos: 6.8, currPos: 10.5, posDelta: -3.7, prevRev: 4200, currRev: 3000, revDelta: -1200, prevClicks: 380, currClicks: 260, daysSinceDecay: 15, severity: "warning", cause: "Content freshness" },
  { query: "crm software pricing comparison", prevPos: 5.2, currPos: 8.6, posDelta: -3.4, prevRev: 3800, currRev: 2850, revDelta: -950, prevClicks: 340, currClicks: 250, daysSinceDecay: 6, severity: "watch", cause: "New SERP features" },
  { query: "lead scoring ai explained", prevPos: 9.1, currPos: 18.4, posDelta: -9.3, prevRev: 2400, currRev: 380, revDelta: -2020, prevClicks: 210, currClicks: 45, daysSinceDecay: 20, severity: "critical", cause: "Page deindexed partial" },
];
const Icons = {
  grid: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  target: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  monitor: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
  fileText: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  dollar: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  barChart: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  users: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  zap: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>,
  pieChart: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>,
  settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  switchOrg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.17-2.83L3 3"/><path d="m21 3-7.83 7.83A4 4 0 0 0 12 13.66V22"/></svg>,
  collapse: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>,
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────
export default function VibeEngineDashboard() {
  const [activePage, setActivePage] = useState("revenue-overview");
  const [activeSubTab, setActiveSubTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [timePeriod, setTimePeriod] = useState("30d");
  const [showForecast, setShowForecast] = useState(false);
  const [expandedQuery, setExpandedQuery] = useState(null);
  const [selectedPlatform, setSelectedPlatform] = useState("ChatGPT");
  const [hoveredDay, setHoveredDay] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const formatCurrency = (n) => n >= 1000 ? "$" + (n / 1000).toFixed(1) + "K" : "$" + n.toLocaleString();

  const tagStyle = (color) => ({
    fontFamily: mono, fontSize: 9, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase",
    color, background: color + "18", border: `1px solid ${color}28`, borderRadius: 3, padding: "2px 7px",
    display: "inline-block",
  });

  const llmBadge = (name, active, color) => (
    <span key={name} style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      fontFamily: mono, fontSize: 8, fontWeight: 600, letterSpacing: 0.5,
      color: active ? color : C.dim, background: active ? color + "15" : "transparent",
      border: `1px solid ${active ? color + "30" : C.border}`,
      borderRadius: 3, padding: "2px 5px",
    }}>
      {active ? "✓" : "✗"} {name}
    </span>
  );

  // ── Sparkline ──
  const Sparkline = ({ data, color, width = 50, height = 16 }) => {
    const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
    const pts = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`).join(" ");
    return <svg width={width} height={height}><polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  };

  // ── Revenue Chart (Interactive) ──
  const RevenueChart = () => {
    const data = showForecast ? [...REVENUE_TREND, ...FORECAST] : REVENUE_TREND;
    const maxVal = Math.max(...data.map(d => d.projected)) * 1.08;
    const w = 600, h = 220, padL = 44, padR = 14, padT = 16, padB = 28;
    const chartW = w - padL - padR, chartH = h - padT - padB;
    const toX = (i) => padL + (i / (data.length - 1)) * chartW;
    const toY = (v) => padT + chartH - (v / maxVal) * chartH;

    // Smooth bezier path builder
    const smoothPath = (key) => {
      const pts = data.map((d, i) => ({ x: toX(i), y: toY(d[key]) }));
      if (pts.length < 2) return "";
      let path = `M${pts[0].x},${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1], curr = pts[i];
        const cpx = (prev.x + curr.x) / 2;
        path += ` C${cpx},${prev.y} ${cpx},${curr.y} ${curr.x},${curr.y}`;
      }
      return path;
    };
    const smoothArea = (key) => `${smoothPath(key)} L${toX(data.length - 1)},${h - padB} L${padL},${h - padB} Z`;
    const gridLines = [0, 0.25, 0.5, 0.75, 1].map(f => Math.round(maxVal * f));
    const hDay = hoveredDay !== null && hoveredDay < data.length ? hoveredDay : null;

    return (
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", display: "block" }}
        onMouseLeave={() => setHoveredDay(null)}>
        <defs>
          <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.green} stopOpacity="0.18" />
            <stop offset="100%" stopColor={C.green} stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.indigo} stopOpacity="0.10" />
            <stop offset="100%" stopColor={C.indigo} stopOpacity="0.01" />
          </linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>

        {/* Grid */}
        {gridLines.map((v, i) => (
          <g key={i}>
            <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke={C.border} strokeWidth="0.5" strokeDasharray={i === 0 ? "0" : "2,3"} />
            <text x={padL - 6} y={toY(v) + 3} fill={C.dim} fontSize="7" fontFamily={mono} textAnchor="end">{formatCurrency(v)}</text>
          </g>
        ))}

        {/* X labels */}
        {data.filter((_, i) => i % (data.length > 35 ? 10 : 5) === 0).map((d) => (
          <text key={d.day} x={toX(data.indexOf(d))} y={h - 6} fill={C.dim} fontSize="7" fontFamily={mono} textAnchor="middle">Day {d.day}</text>
        ))}

        {/* Forecast zone */}
        {showForecast && (
          <>
            <rect x={toX(29)} y={padT} width={toX(data.length - 1) - toX(29)} height={chartH} fill={C.indigo} fillOpacity="0.03" />
            <line x1={toX(29)} y1={padT} x2={toX(29)} y2={h - padB} stroke={C.indigo} strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
            <text x={toX(29) + 6} y={padT + 10} fill={C.indigo} fontSize="7" fontFamily={mono} fontWeight="600" opacity="0.7">FORECAST</text>
          </>
        )}

        {/* Area fills */}
        <path d={smoothArea("projected")} fill="url(#gI)" />
        <path d={smoothArea("actual")} fill="url(#gG)" />

        {/* Lines */}
        <path d={smoothPath("dark")} fill="none" stroke={C.amber} strokeWidth="1.3" strokeLinecap="round" strokeDasharray="5,4" opacity="0.7" />
        <path d={smoothPath("projected")} fill="none" stroke={C.indigo} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        <path d={smoothPath("actual")} fill="none" stroke={C.green} strokeWidth="2.5" strokeLinecap="round" filter="url(#glow)" />

        {/* Endpoint dots */}
        {[{ k: "actual", c: C.green, r: 3.5 }, { k: "projected", c: C.indigo, r: 3 }].map(({ k, c, r }) => {
          const li = data.length - 1;
          return (<g key={k}><circle cx={toX(li)} cy={toY(data[li][k])} r={r + 2} fill={c} opacity="0.15" /><circle cx={toX(li)} cy={toY(data[li][k])} r={r} fill={C.bg} stroke={c} strokeWidth="2" /></g>);
        })}

        {/* Hover zones */}
        {data.map((d, i) => (
          <rect key={i} x={toX(i) - chartW / data.length / 2} y={padT} width={chartW / data.length} height={chartH}
            fill="transparent" style={{ cursor: "crosshair" }} onMouseEnter={() => setHoveredDay(i)} />
        ))}

        {/* Hover tooltip */}
        {hDay !== null && (() => {
          const tx = toX(hDay);
          const flipX = tx > w * 0.65;
          const tooltipX = flipX ? tx - 122 : tx + 10;
          return (
            <g>
              <line x1={toX(hDay)} y1={padT} x2={toX(hDay)} y2={h - padB} stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3,2" />
              {[{ k: "actual", c: C.green }, { k: "projected", c: C.indigo }, { k: "dark", c: C.amber }].map(({ k, c }) => (
                <g key={k}><circle cx={toX(hDay)} cy={toY(data[hDay][k])} r={5} fill={c} opacity="0.2" /><circle cx={toX(hDay)} cy={toY(data[hDay][k])} r={3} fill={C.bg} stroke={c} strokeWidth="1.5" /></g>
              ))}
              <rect x={tooltipX} y={padT + 4} width={112} height={72} rx="6" fill="#14161c" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
              <text x={tooltipX + 8} y={padT + 18} fill={C.dim} fontSize="7" fontFamily={mono} fontWeight="600">DAY {data[hDay].day}</text>
              {[{ l: "Actual", v: formatCurrency(data[hDay].actual), c: C.green },
                { l: "Projected", v: formatCurrency(data[hDay].projected), c: C.indigo },
                { l: "Dark Rev", v: formatCurrency(data[hDay].dark), c: C.amber }].map((row, ri) => (
                <g key={ri}>
                  <circle cx={tooltipX + 11} cy={padT + 30 + ri * 16} r="3" fill={row.c} />
                  <text x={tooltipX + 18} y={padT + 33 + ri * 16} fill={C.body} fontSize="7" fontFamily={mono}>{row.l}</text>
                  <text x={tooltipX + 104} y={padT + 33 + ri * 16} fill={row.c} fontSize="8" fontFamily={mono} fontWeight="700" textAnchor="end">{row.v}</text>
                </g>
              ))}
            </g>
          );
        })()}
      </svg>
    );
  };

  // ── Revenue Summary Stats ──
  const RevenueSummaryStats = () => {
    const totalActual = REVENUE_TREND.reduce((s, d) => s + d.actual, 0);
    const totalDark = REVENUE_TREND.reduce((s, d) => s + d.dark, 0);
    const dailyAvg = Math.round(totalActual / REVENUE_TREND.length);
    const bestDay = REVENUE_TREND.reduce((b, d) => d.actual > b.actual ? d : b, REVENUE_TREND[0]);
    const firstH = REVENUE_TREND.slice(0, 15).reduce((s, d) => s + d.actual, 0);
    const secondH = REVENUE_TREND.slice(15).reduce((s, d) => s + d.actual, 0);
    const growth = ((secondH - firstH) / firstH * 100).toFixed(1);
    const stats = [
      { label: "30D Actual", value: formatCurrency(totalActual), color: C.green, sub: "from GA4" },
      { label: "Daily Avg", value: formatCurrency(dailyAvg), color: C.head, sub: "per day" },
      { label: "Best Day", value: `Day ${bestDay.day}`, color: C.amber, sub: formatCurrency(bestDay.actual) },
      { label: "30D Growth", value: `${growth > 0 ? "+" : ""}${growth}%`, color: growth > 0 ? C.green : C.red, sub: "2nd vs 1st half" },
      { label: "Dark Rev Est.", value: formatCurrency(totalDark), color: C.amber, sub: "unattributed" },
    ];
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginTop: 12,
        padding: "12px 14px", borderRadius: 8, background: "rgba(255,255,255,0.015)", border: `1px solid ${C.border}` }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: display, fontSize: 18, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, marginTop: 2 }}>{s.sub}</div>
          </div>
        ))}
      </div>
    );
  };

  // ── Daily Breakdown Mini Bars ──
  const RevenueDailyBreakdown = () => {
    const last7 = REVENUE_TREND.slice(-7);
    const maxDay = Math.max(...last7.map(d => d.projected));
    return (
      <div style={{ marginTop: 12 }}>
        <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 8 }}>LAST 7 DAYS — DAILY BREAKDOWN</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
          {last7.map((d, i) => {
            const actualH = (d.actual / maxDay) * 60;
            const projH = (d.projected / maxDay) * 60;
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <div style={{ width: "100%", height: 64, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", position: "relative" }}>
                  <div style={{ position: "absolute", bottom: 0, width: "70%", height: projH, borderRadius: "3px 3px 0 0", background: C.indigo, opacity: 0.08, border: `1px solid ${C.indigo}15` }} />
                  <div style={{ position: "absolute", bottom: 0, width: "70%", height: actualH, borderRadius: "3px 3px 0 0", background: `linear-gradient(180deg, ${C.green}90, ${C.green}40)`, transition: "height 0.4s ease" }} />
                </div>
                <div style={{ fontFamily: mono, fontSize: 8, color: C.green, fontWeight: 600 }}>{formatCurrency(d.actual)}</div>
                <div style={{ fontFamily: mono, fontSize: 7, color: C.dim }}>D{d.day}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8 }}>
          {[{ c: C.green, l: "Actual" }, { c: C.indigo, l: "Projected", opacity: 0.3 }].map(le => (
            <div key={le.l} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: le.c, opacity: le.opacity || 1 }} />
              <span style={{ fontFamily: mono, fontSize: 7, color: C.dim }}>{le.l}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── Donut ──
  const DonutChart = () => {
    const total = AI_SOURCES.reduce((s, a) => s + a.rev, 0);
    let cum = -90;
    const r = 52, cx = 62, cy = 62, sw = 14;
    const polar = (cx, cy, r, deg) => ({ x: cx + r * Math.cos(deg * Math.PI / 180), y: cy + r * Math.sin(deg * Math.PI / 180) });
    return (
      <svg width={124} height={124} viewBox="0 0 124 124">
        {AI_SOURCES.map((src, i) => {
          const angle = (src.rev / total) * 360;
          const s = polar(cx, cy, r, cum); cum += angle; const e = polar(cx, cy, r, cum);
          return <path key={i} d={`M ${s.x} ${s.y} A ${r} ${r} 0 ${angle > 180 ? 1 : 0} 1 ${e.x} ${e.y}`} fill="none" stroke={src.color} strokeWidth={sw} strokeLinecap="round" />;
        })}
        <text x={cx} y={cy - 4} textAnchor="middle" fill={C.head} fontSize="15" fontWeight="900" fontFamily={display}>{formatCurrency(total)}</text>
        <text x={cx} y={cy + 9} textAnchor="middle" fill={C.dim} fontSize="7" fontFamily={mono}>TOTAL AI REV</text>
      </svg>
    );
  };

  const HBar = ({ value, max, color }) => (
    <div style={{ flex: 1, height: 5, background: "rgba(255,255,255,0.03)", borderRadius: 3, overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.8s ease" }} />
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // SIDEBAR
  // ─────────────────────────────────────────────────────────────────────────
  const sidebarWidth = sidebarCollapsed ? 60 : 250;

  const sidebarSections = [
    {
      label: "OVERVIEW",
      items: [{ id: "control-center", label: "Control Center", icon: Icons.grid }],
    },
    {
      label: "DISCOVERY",
      items: [
        { id: "query-discovery", label: "AI Query Discovery", icon: Icons.search, tm: true },
        { id: "deep-prompt", label: "AI Deep Prompt Analysis", icon: Icons.target, tm: true },
      ],
    },
    {
      label: "MONITORING",
      items: [{ id: "monitoring", label: "AI Monitoring", icon: Icons.monitor, tm: true }],
    },
    {
      label: "REVENUE",
      items: [
        { id: "revenue-overview", label: "Revenue Intelligence", icon: Icons.dollar, tm: true, isNew: true },
      ],
    },
    {
      label: "GENERATION",
      items: [{ id: "content-gen", label: "AI Content Generation", icon: Icons.fileText }],
    },
  ];

  const renderSidebar = () => (
    <div style={{
      width: sidebarWidth, minHeight: "100vh", background: C.sidebarBg,
      borderRight: `1px solid ${C.sidebarBorder}`, display: "flex", flexDirection: "column",
      transition: "width 0.2s ease", flexShrink: 0, position: "relative", overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{
        padding: sidebarCollapsed ? "20px 12px" : "20px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {!sidebarCollapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M7 2l3 6-3 6 3 6" stroke={C.cyan} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 4l3 6-3 6 3 4" stroke={C.cyan} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
            </svg>
            <span style={{ fontFamily: sans, fontSize: 16, fontWeight: 700, color: C.head, letterSpacing: -0.3 }}>
              Vibe Engine <span style={{ color: C.cyan }}>AI</span>
            </span>
          </div>
        )}
        <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} style={{
          background: "none", border: "none", color: C.dim, cursor: "pointer", padding: 4,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {Icons.collapse}
        </button>
      </div>

      {/* Switch Org */}
      {!sidebarCollapsed && (
        <div style={{
          margin: "0 14px 16px", padding: "9px 14px", borderRadius: 8,
          border: `1px solid ${C.cyan}30`, background: `${C.cyan}08`,
          display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
        }}>
          <span style={{ color: C.cyan }}>{Icons.switchOrg}</span>
          <span style={{ fontFamily: sans, fontSize: 13, color: C.cyan, fontWeight: 500 }}>Switch Organization</span>
        </div>
      )}

      {/* Sections */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 8px" }}>
        {sidebarSections.map((section) => (
          <div key={section.label} style={{ marginBottom: 16 }}>
            {!sidebarCollapsed && (
              <div style={{
                fontFamily: sans, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase",
                color: C.sectionLabel, padding: "8px 12px 4px",
              }}>{section.label}</div>
            )}
            {section.items.map((item) => {
              const isActive = activePage === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: sidebarCollapsed ? "10px 16px" : "10px 12px",
                    marginBottom: 2, borderRadius: 8, cursor: "pointer",
                    background: isActive ? C.activeItemBg : "transparent",
                    borderLeft: isActive ? `3px solid ${C.activeBorder}` : "3px solid transparent",
                    transition: "all 0.15s",
                    position: "relative",
                  }}
                >
                  <span style={{ color: isActive ? C.itemTextActive : C.itemText, flexShrink: 0, display: "flex" }}>
                    {item.icon}
                  </span>
                  {!sidebarCollapsed && (
                    <span style={{
                      fontFamily: sans, fontSize: 13, color: isActive ? C.itemTextActive : C.itemText,
                      fontWeight: isActive ? 600 : 400, whiteSpace: "nowrap",
                    }}>
                      {item.label}
                      {item.tm && <sup style={{ fontSize: 8, color: C.dim, marginLeft: 1 }}>™</sup>}
                    </span>
                  )}
                  {!sidebarCollapsed && item.isNew && (
                    <span style={{
                      marginLeft: "auto", fontFamily: mono, fontSize: 8, fontWeight: 700, letterSpacing: 0.8,
                      color: C.green, background: C.greenDim, border: `1px solid ${C.green}30`,
                      borderRadius: 3, padding: "1px 5px",
                    }}>NEW</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Settings */}
      <div style={{
        padding: "12px 8px 16px", borderTop: `1px solid ${C.sidebarBorder}`,
      }}>
        <div
          onClick={() => setActivePage("settings")}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: sidebarCollapsed ? "10px 16px" : "10px 12px",
            borderRadius: 8, cursor: "pointer",
            borderLeft: activePage === "settings" ? `3px solid ${C.activeBorder}` : "3px solid transparent",
            background: activePage === "settings" ? C.activeItemBg : "transparent",
          }}
        >
          <span style={{ color: C.itemText, display: "flex" }}>{Icons.settings}</span>
          {!sidebarCollapsed && <span style={{ fontFamily: sans, fontSize: 13, color: C.itemText }}>Settings</span>}
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // SUB-TAB BAR (inside Revenue Intelligence)
  // ─────────────────────────────────────────────────────────────────────────
  const subTabs = [
    { id: "overview", label: "Overview", icon: "◈" },
    { id: "queries", label: "Queries & Opportunities", icon: "◎" },
    { id: "ai-vs-organic", label: "AI vs Organic", icon: "⟃" },
    { id: "pages", label: "Landing Pages", icon: "▤" },
    { id: "funnel", label: "Funnel", icon: "▽" },
    { id: "gaps", label: "Content Gaps", icon: "◇" },
    { id: "decay", label: "Decay Alerts", icon: "▼" },
    { id: "competitors", label: "Competitors", icon: "▲" },
    { id: "sources", label: "AI Sources", icon: "◆" },
  ];

  // ─────────────────────────────────────────────────────────────────────────
  // CONTENT RENDERERS
  // ─────────────────────────────────────────────────────────────────────────

  const renderKPIs = () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, animation: "fadeUp 0.4s ease" }}>
      {KPI.map((k, i) => (
        <div key={i} style={{
          background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10,
          padding: "16px 18px", position: "relative", overflow: "hidden",
          animation: `fadeUp 0.5s ease ${i * 60}ms both`,
        }}>
          <div style={{ position: "absolute", top: 10, right: 12, fontSize: 18, color: k.color, opacity: 0.12 }}>{k.icon}</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>{k.label}</div>
          <div style={{ fontFamily: display, fontSize: 30, fontWeight: 900, color: k.color, letterSpacing: -1, lineHeight: 1 }}>{k.value}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
            <Sparkline data={REVENUE_TREND.slice(-10).map(d => d.actual + i * 200)} color={k.color} width={36} height={12} />
            <span style={{ fontFamily: mono, fontSize: 9, color: k.delta > 0 ? C.green : k.delta < 0 ? C.red : C.body }}>
              {k.delta > 0 ? "↑" : "↓"} {k.sub}
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  const renderChart = () => (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.15s both" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontFamily: display, fontSize: 17, fontWeight: 800, color: C.head }}>Revenue Trend</div>
            <span style={{ fontFamily: mono, fontSize: 7, fontWeight: 700, letterSpacing: 1,
              color: C.green, background: C.greenDim, border: `1px solid ${C.green}30`,
              borderRadius: 3, padding: "1px 5px" }}>LIVE</span>
          </div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginTop: 2 }}>GA4 ACTUAL + GSC PROJECTED + DARK REVENUE ESTIMATE</div>
        </div>
        <div style={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {["30d", "60d", "90d"].map(p => (
            <button key={p} onClick={() => { setTimePeriod(p); setShowForecast(false); }} style={{
              fontFamily: mono, fontSize: 9, fontWeight: 600, padding: "4px 9px", borderRadius: 4,
              border: `1px solid ${timePeriod === p && !showForecast ? C.green + "40" : C.border}`,
              background: timePeriod === p && !showForecast ? C.greenDim : "transparent",
              color: timePeriod === p && !showForecast ? C.green : C.dim, cursor: "pointer",
            }}>{p}</button>
          ))}
          <button onClick={() => setShowForecast(!showForecast)} style={{
            fontFamily: mono, fontSize: 9, fontWeight: 600, padding: "4px 9px", borderRadius: 4,
            border: `1px solid ${showForecast ? C.indigo + "40" : C.border}`,
            background: showForecast ? C.indigoDim : "transparent",
            color: showForecast ? C.indigo : C.dim, cursor: "pointer",
          }}>+30d Forecast</button>
        </div>
      </div>
      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginBottom: 6 }}>
        {[{ c: C.green, l: "Actual Revenue (GA4)", glow: true }, { c: C.indigo, l: "Projected Revenue" }, { c: C.amber, l: "Dark Revenue Est.", dashed: true }].map(le => (
          <div key={le.l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 16, height: le.glow ? 3 : 2, borderRadius: 2,
              background: le.dashed ? "transparent" : le.c,
              borderBottom: le.dashed ? `2px dashed ${le.c}` : "none",
              boxShadow: le.glow ? `0 0 6px ${le.c}60` : "none" }} />
            <span style={{ fontFamily: mono, fontSize: 8, color: C.body }}>{le.l}</span>
          </div>
        ))}
      </div>
      {/* Chart */}
      <RevenueChart />
      {/* Summary Stats */}
      <RevenueSummaryStats />
      {/* Daily Breakdown */}
      <RevenueDailyBreakdown />
    </div>
  );

  const renderCompetitors = () => (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.2s both" }}>
      <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head, marginBottom: 3 }}>Competitive Ranking</div>
      <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginBottom: 14 }}>AI SEARCH REVENUE COMPARISON</div>
      <div style={{ display: "grid", gridTemplateColumns: "30px 1fr 72px 78px 44px 48px", gap: 6, padding: "4px 8px" }}>
        {["#", "Brand", "Attr.", "Est.", "Vis", "Cov"].map(h => (
          <div key={h} style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>{h}</div>
        ))}
      </div>
      {COMPETITORS.map((c, i) => (
        <div key={i} style={{
          display: "grid", gridTemplateColumns: "30px 1fr 72px 78px 44px 48px",
          gap: 6, padding: "8px 8px", borderRadius: 6,
          background: c.isYou ? C.blueDim : "transparent",
          borderLeft: c.isYou ? `2px solid ${C.blue}` : "2px solid transparent",
        }}>
          <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 700, color: C.head, display: "flex", alignItems: "center", gap: 2 }}>
            {c.rank}
            {c.delta > 0 && <span style={{ fontSize: 7, color: C.green }}>↑</span>}
            {c.delta < 0 && <span style={{ fontSize: 7, color: C.red }}>↓</span>}
          </div>
          <div style={{ fontFamily: mono, fontSize: 11, color: c.isYou ? C.blue : C.head, fontWeight: c.isYou ? 700 : 400, display: "flex", alignItems: "center", gap: 4 }}>
            {c.brand}
            {c.isYou && <span style={{ ...tagStyle(C.blue), fontSize: 7, padding: "1px 4px" }}>YOU</span>}
          </div>
          <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{formatCurrency(c.attrRev)}</div>
          <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 600 }}>{formatCurrency(c.estRev)}</div>
          <div style={{ fontFamily: mono, fontSize: 10, color: c.visibility >= 70 ? C.green : c.visibility >= 50 ? C.amber : C.red }}>{c.visibility}</div>
          <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{c.coverage}%</div>
        </div>
      ))}
      <div style={{
        marginTop: 12, padding: "10px 12px", borderRadius: 6,
        background: C.amberDim, border: `1px solid ${C.amber}20`,
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{ fontSize: 14, color: C.amber }}>▲</span>
        <div>
          <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 700, color: C.amber }}>Gap to #1: $31,600/mo</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.body, marginTop: 2 }}>Increase visibility 67→82 to close gap</div>
        </div>
      </div>
    </div>
  );

  const renderTopQueries = () => (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.2s both" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head }}>Top Revenue-Driving Queries</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginTop: 1 }}>RANKED BY ESTIMATED REVENUE · CLICK ROW FOR GSC DATA</div>
        </div>
        <span style={tagStyle(C.green)}>TOP 8</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 62px 120px 52px 52px 68px 68px", gap: 6, padding: "6px 10px", borderBottom: `1px solid ${C.border}` }}>
        {["Query", "Intent", "AI Platforms", "Sess.", "Conv", "Attr.", "Est. Rev"].map(h => (
          <div key={h} style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>{h}</div>
        ))}
      </div>
      {TOP_QUERIES.map((q, i) => (
        <div key={i}>
          <div onClick={() => setExpandedQuery(expandedQuery === i ? null : i)} style={{
            display: "grid", gridTemplateColumns: "1fr 62px 120px 52px 52px 68px 68px",
            gap: 6, padding: "10px 10px", cursor: "pointer",
            borderBottom: `1px solid ${C.border}`, background: expandedQuery === i ? C.bgHover : "transparent",
            transition: "background 0.15s",
          }}>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.head, lineHeight: 1.3, display: "flex", gap: 5 }}>
              <span style={{ color: C.dim, fontSize: 9, minWidth: 14 }}>#{i + 1}</span>
              <span>{q.query}</span>
            </div>
            <div><span style={tagStyle(q.intent === "Commercial" ? C.amber : q.intent === "Transactional" ? C.green : C.indigo)}>{q.intent.slice(0, 5)}</span></div>
            <div style={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
              {llmBadge("GPT", q.llms.chatgpt, "#10a37f")}
              {llmBadge("PPX", q.llms.perplexity, "#20b2aa")}
              {llmBadge("GEM", q.llms.gemini, "#4285f4")}
              {llmBadge("CLD", q.llms.claude, "#d4a574")}
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{q.sessions}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.head, fontWeight: 600 }}>{q.conversions}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{formatCurrency(q.attrRev)}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 700 }}>{formatCurrency(q.estRev)}</div>
          </div>
          {expandedQuery === i && (
            <div style={{
              padding: "12px 10px 12px 32px", background: C.bgRaised,
              borderBottom: `1px solid ${C.border}`, animation: "fadeUp 0.2s ease",
              display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12,
            }}>
              {[
                { label: "GSC Clicks", value: q.gscClicks.toLocaleString(), color: C.cyanBright },
                { label: "Impressions", value: q.gscImpr.toLocaleString(), color: C.body },
                { label: "CTR", value: q.ctr + "%", color: q.ctr > 5 ? C.green : C.amber },
                { label: "Avg Position", value: q.pos.toFixed(1), color: q.pos < 10 ? C.green : C.amber },
                { label: "Rev Share", value: q.share + "%", color: C.indigo },
              ].map(d => (
                <div key={d.label}>
                  <div style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", marginBottom: 3 }}>{d.label}</div>
                  <div style={{ fontFamily: display, fontSize: 20, fontWeight: 800, color: d.color }}>{d.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderAISources = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.2s both" }}>
        <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head, marginBottom: 3 }}>AI Source Revenue</div>
        <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginBottom: 16 }}>WHICH AI PLATFORM DRIVES REVENUE?</div>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <DonutChart />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            {AI_SOURCES.map((src, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: src.color, flexShrink: 0 }} />
                <div style={{ minWidth: 64 }}>
                  <div style={{ fontFamily: mono, fontSize: 10, color: C.head, fontWeight: 600 }}>{src.platform}</div>
                </div>
                <HBar value={src.rev} max={AI_SOURCES[0].rev} color={src.color} />
                <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 600, minWidth: 44, textAlign: "right" }}>{formatCurrency(src.rev)}</div>
                <div style={{ fontFamily: mono, fontSize: 9, color: C.body, minWidth: 34 }}>{src.rate}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Detail Table */}
      <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.3s both" }}>
        <div style={{ fontFamily: display, fontSize: 14, fontWeight: 800, color: C.head, marginBottom: 12 }}>Platform Performance Detail</div>
        <div style={{ display: "grid", gridTemplateColumns: "90px 62px 44px 68px 48px 48px 62px 50px", gap: 6, padding: "6px 8px", borderBottom: `1px solid ${C.border}` }}>
          {["Platform", "Sessions", "Conv", "Revenue", "Rate", "AOV", "Rev/Sess", "Vis."].map(h => (
            <div key={h} style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>{h}</div>
          ))}
        </div>
        {AI_SOURCES.map((src, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "90px 62px 44px 68px 48px 48px 62px 50px", gap: 6, padding: "9px 8px", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.head, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: src.color }} />{src.platform}
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{src.sessions.toLocaleString()}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.head }}>{src.conv}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 600 }}>{formatCurrency(src.rev)}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: src.rate >= 8 ? C.green : src.rate >= 5 ? C.amber : C.red }}>{src.rate}%</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>${src.aov}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.indigo }}>${src.perSession}</div>
            <div style={{ fontFamily: mono, fontSize: 10, color: src.vis >= 60 ? C.green : src.vis >= 40 ? C.amber : C.red }}>{src.vis}/100</div>
          </div>
        ))}
      </div>
      {/* ── Top Queries by AI Platform ── */}
      <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.4s both" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head }}>Top Queries by AI Platform</div>
            <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginTop: 1 }}>WHICH QUERIES ARE PERFORMING BEST ON EACH AI SOURCE?</div>
          </div>
        </div>

        {/* Platform Selector Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
          {Object.keys(AI_PLATFORM_QUERIES).map(p => {
            const isActive = selectedPlatform === p;
            const platData = AI_PLATFORM_QUERIES[p];
            return (
              <button key={p} onClick={() => setSelectedPlatform(p)} style={{
                fontFamily: mono, fontSize: 10, fontWeight: 600, letterSpacing: 0.3,
                padding: "7px 14px", borderRadius: 6, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6,
                background: isActive ? platData.color + "18" : "rgba(255,255,255,0.02)",
                border: `1px solid ${isActive ? platData.color + "40" : C.border}`,
                color: isActive ? platData.color : C.dim,
                transition: "all 0.15s",
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: isActive ? platData.color : C.dim }} />
                {p}
              </button>
            );
          })}
        </div>

        {/* Platform Summary Bar */}
        {(() => {
          const pData = AI_PLATFORM_QUERIES[selectedPlatform];
          const srcData = AI_SOURCES.find(s => s.platform === selectedPlatform);
          const totalQRev = pData.queries.reduce((s, q) => s + q.rev, 0);
          const totalQConv = pData.queries.reduce((s, q) => s + q.conv, 0);
          const topQueryRev = pData.queries[0].rev;
          return (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16,
              padding: "12px 14px", borderRadius: 8,
              background: pData.color + "08", border: `1px solid ${pData.color}18`,
            }}>
              {[
                { label: "Total Revenue", value: formatCurrency(srcData.rev), color: pData.color },
                { label: "Top Query Rev", value: formatCurrency(topQueryRev), color: C.green },
                { label: "Avg Conv Rate", value: srcData.rate + "%", color: srcData.rate >= 8 ? C.green : srcData.rate >= 5 ? C.amber : C.red },
                { label: "Queries Tracked", value: pData.queries.length, color: C.head },
              ].map(m => (
                <div key={m.label}>
                  <div style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", marginBottom: 3 }}>{m.label}</div>
                  <div style={{ fontFamily: display, fontSize: 22, fontWeight: 900, color: m.color }}>{m.value}</div>
                </div>
              ))}
            </div>
          );
        })()}

        {/* Query Table Header */}
        <div style={{
          display: "grid", gridTemplateColumns: "28px 1fr 62px 46px 72px 52px 52px",
          gap: 6, padding: "6px 10px", borderBottom: `1px solid ${C.border}`,
        }}>
          {["#", "Query", "Sessions", "Conv", "Revenue", "Rate", "Trend"].map(h => (
            <div key={h} style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>{h}</div>
          ))}
        </div>

        {/* Query Rows */}
        {AI_PLATFORM_QUERIES[selectedPlatform].queries.map((q, i) => {
          const pColor = AI_PLATFORM_QUERIES[selectedPlatform].color;
          const bestRate = Math.max(...AI_PLATFORM_QUERIES[selectedPlatform].queries.map(x => x.rate));
          const isTop = q.rate === bestRate;
          return (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "28px 1fr 62px 46px 72px 52px 52px",
              gap: 6, padding: "10px 10px", borderBottom: `1px solid ${C.border}`,
              background: i === 0 ? pColor + "06" : "transparent",
              transition: "background 0.15s",
            }}>
              <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 700, color: i === 0 ? pColor : C.dim }}>
                {i === 0 ? "★" : q.rank}
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.head, lineHeight: 1.4 }}>
                {q.query}
                {i === 0 && <span style={{
                  marginLeft: 6, fontFamily: mono, fontSize: 7, fontWeight: 700, letterSpacing: 1,
                  color: pColor, background: pColor + "18", border: `1px solid ${pColor}28`,
                  borderRadius: 3, padding: "1px 5px",
                }}>TOP PERFORMER</span>}
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{q.sessions}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.head, fontWeight: 600 }}>{q.conv}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 700 }}>{formatCurrency(q.rev)}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: isTop ? C.green : q.rate >= 5 ? C.amber : C.red, fontWeight: isTop ? 700 : 400 }}>{q.rate}%</div>
              <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <span style={{
                  fontFamily: mono, fontSize: 9, fontWeight: 600,
                  color: q.trend === "up" ? C.green : q.trend === "down" ? C.red : C.dim,
                }}>
                  {q.trend === "up" ? "↑" : q.trend === "down" ? "↓" : "→"}
                </span>
                <span style={{ fontFamily: mono, fontSize: 8, color: q.trend === "up" ? C.green : q.trend === "down" ? C.red : C.dim }}>
                  {q.trend === "up" ? "Rising" : q.trend === "down" ? "Falling" : "Stable"}
                </span>
              </div>
            </div>
          );
        })}

        {/* Platform Insight Callout */}
        {(() => {
          const insights = {
            ChatGPT: { icon: "◈", color: "#10a37f", title: "ChatGPT drives highest volume", body: "54% of all AI revenue comes from ChatGPT but at a lower 6.7% conversion rate. \"best AI CRM software\" alone drives $5.2K/mo. Optimize product pages cited by ChatGPT to improve conversion." },
            Perplexity: { icon: "★", color: "#20b2aa", title: "Perplexity has best conversions", body: "10% conversion rate — 49% higher than ChatGPT. \"ai powered customer support tools\" converts at 11.1%. Perplexity users have stronger purchase intent — prioritize visibility here for highest ROI." },
            Gemini: { icon: "▲", color: "#4285f4", title: "Gemini is your growth opportunity", body: "Only 42/100 visibility but 4.3% conversion rate is climbing. Improving Gemini visibility to 65 could add $4.8K/mo. Focus on structured data and schema markup for Gemini optimization." },
            Claude: { icon: "◆", color: "#d4a574", title: "Claude shows emerging potential", body: "Smallest volume but 5% conversion rate beats Gemini. \"ai powered customer support tools\" converts best at 5.6%. Claude users tend to research deeply — long-form content performs well here." },
          };
          const ins = insights[selectedPlatform];
          return (
            <div style={{
              marginTop: 14, padding: "12px 14px", borderRadius: 8,
              background: ins.color + "10", border: `1px solid ${ins.color}20`,
              display: "flex", alignItems: "flex-start", gap: 10,
            }}>
              <span style={{ fontSize: 16, color: ins.color, marginTop: 1 }}>{ins.icon}</span>
              <div>
                <div style={{ fontFamily: display, fontSize: 13, fontWeight: 800, color: ins.color, marginBottom: 3 }}>{ins.title}</div>
                <div style={{ fontFamily: mono, fontSize: 10, color: C.body, lineHeight: 1.65 }}>{ins.body}</div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );

  const renderOpportunities = () => (
    <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.2s both" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head }}><span style={{ color: C.cyanBright }}>⚡</span> Revenue Opportunities</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginTop: 1 }}>HIGH IMPRESSIONS + LOW CTR + IMPROVABLE POSITION</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: display, fontSize: 20, fontWeight: 900, color: C.cyanBright }}>
            +{formatCurrency(OPPORTUNITY_QUERIES.reduce((s, q) => s + q.potentialRev - q.currentRev, 0))}/mo
          </div>
          <div style={{ fontFamily: mono, fontSize: 8, color: C.dim }}>TOTAL UPSIDE</div>
        </div>
      </div>
      {OPPORTUNITY_QUERIES.map((q, i) => (
        <div key={i} style={{
          display: "grid", gridTemplateColumns: "1fr 72px 52px 68px 50px 68px 72px 60px",
          gap: 6, padding: "10px 10px", borderRadius: 6, marginBottom: 4,
          background: C.bgRaised, border: `1px solid ${C.border}`, alignItems: "center",
        }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: C.head }}>{q.query}</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.body }}>{q.impressions.toLocaleString()}</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.red }}>{q.ctr}%</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.amber }}>Pos {q.position}</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.green }}>→{q.targetPos}</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim }}>{formatCurrency(q.currentRev)}</div>
          <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 700 }}>{formatCurrency(q.potentialRev)}</div>
          <div style={{ fontFamily: mono, fontSize: 9, fontWeight: 700, color: C.cyanBright, background: C.cyanDim, borderRadius: 3, padding: "2px 5px", textAlign: "center" }}>
            +{formatCurrency(q.potentialRev - q.currentRev)}
          </div>
        </div>
      ))}
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // AI VS ORGANIC
  // ─────────────────────────────────────────────────────────────────────────
  const renderAIvsOrganic = () => {
    const ai = AI_VS_ORGANIC.ai, org = AI_VS_ORGANIC.organic;
    const totalRev = ai.revenue + org.revenue;
    const aiPct = ((ai.revenue / totalRev) * 100).toFixed(1);
    const trend = AI_VS_ORGANIC.trend;
    const maxTrend = Math.max(...trend.map(t => t.aiRev + t.orgRev));

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Headline */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.4s ease both" }}>
          <div style={{ fontFamily: display, fontSize: 17, fontWeight: 800, color: C.head, marginBottom: 3 }}>AI Search vs Organic: Revenue Split</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginBottom: 16 }}>IS AI SEARCH ACTUALLY WORTH IT? HERE\u2019S THE PROOF.</div>

          {/* Big split bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 0, height: 36, borderRadius: 6, overflow: "hidden", marginBottom: 16 }}>
            <div style={{ width: `${aiPct}%`, height: "100%", background: `linear-gradient(90deg, ${C.green}cc, ${C.green}80)`, display: "flex", alignItems: "center", justifyContent: "center", transition: "width 0.8s ease" }}>
              <span style={{ fontFamily: display, fontSize: 14, fontWeight: 900, color: C.bg }}>AI {aiPct}%</span>
            </div>
            <div style={{ flex: 1, height: "100%", background: `linear-gradient(90deg, ${C.indigo}60, ${C.indigo}30)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: display, fontSize: 14, fontWeight: 900, color: C.head }}>Organic {(100 - aiPct).toFixed(1)}%</span>
            </div>
          </div>

          {/* Comparison grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px", gap: 4 }}>
            <div />
            <div style={{ textAlign: "center", padding: "6px 0", borderRadius: "6px 6px 0 0", background: C.greenDim }}>
              <span style={{ fontFamily: mono, fontSize: 8, fontWeight: 700, color: C.green, letterSpacing: 1 }}>AI SEARCH</span>
            </div>
            <div style={{ textAlign: "center", padding: "6px 0", borderRadius: "6px 6px 0 0", background: C.indigoDim }}>
              <span style={{ fontFamily: mono, fontSize: 8, fontWeight: 700, color: C.indigo, letterSpacing: 1 }}>ORGANIC</span>
            </div>
            {[
              { label: "Sessions", ai: ai.sessions.toLocaleString(), org: org.sessions.toLocaleString() },
              { label: "Conversions", ai: ai.conversions, org: org.conversions },
              { label: "Revenue", ai: formatCurrency(ai.revenue), org: formatCurrency(org.revenue), highlight: true },
              { label: "Conv. Rate", ai: ai.convRate + "%", org: org.convRate + "%", aiWins: ai.convRate > org.convRate },
              { label: "AOV", ai: "$" + ai.aov, org: "$" + org.aov, aiWins: ai.aov > org.aov },
              { label: "Avg Session", ai: ai.avgSessionDuration, org: org.avgSessionDuration },
              { label: "Bounce Rate", ai: ai.bounceRate + "%", org: org.bounceRate + "%", aiWins: ai.bounceRate < org.bounceRate },
            ].map((row, i) => (
              <div key={i} style={{ display: "contents" }}>
                <div style={{ fontFamily: mono, fontSize: 10, color: C.body, padding: "8px 10px", borderBottom: `1px solid ${C.border}` }}>{row.label}</div>
                <div style={{ fontFamily: mono, fontSize: 11, color: row.aiWins !== undefined && row.aiWins ? C.green : row.highlight ? C.green : C.head, fontWeight: row.highlight ? 700 : 500, textAlign: "center", padding: "8px 10px", borderBottom: `1px solid ${C.border}`, background: row.aiWins ? C.greenDim : "transparent" }}>
                  {row.ai} {row.aiWins !== undefined && row.aiWins && <span style={{ fontSize: 8 }}>✓</span>}
                </div>
                <div style={{ fontFamily: mono, fontSize: 11, color: row.aiWins !== undefined && !row.aiWins ? C.indigo : C.head, fontWeight: row.highlight ? 700 : 500, textAlign: "center", padding: "8px 10px", borderBottom: `1px solid ${C.border}`, background: row.aiWins !== undefined && !row.aiWins ? C.indigoDim : "transparent" }}>
                  {row.org} {row.aiWins !== undefined && !row.aiWins && <span style={{ fontSize: 8 }}>✓</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Key takeaway */}
          <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 6, background: C.greenDim, border: `1px solid ${C.green}20`, display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 14, color: C.green }}>◈</span>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.green }}>
              AI search converts at <strong>{ai.convRate}%</strong> vs organic\u2019s <strong>{org.convRate}%</strong> \u2014 that\u2019s <strong>{(ai.convRate / org.convRate).toFixed(1)}x</strong> higher. Each AI session is worth <strong>${(ai.revenue / ai.sessions).toFixed(2)}</strong> vs <strong>${(org.revenue / org.sessions).toFixed(2)}</strong> for organic.
            </div>
          </div>
        </div>

        {/* 12-month trend */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.15s both" }}>
          <div style={{ fontFamily: display, fontSize: 14, fontWeight: 800, color: C.head, marginBottom: 12 }}>12-Month Revenue Trend: AI vs Organic</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4 }}>
            {trend.map((t, i) => {
              const aiH = (t.aiRev / maxTrend) * 70;
              const orgH = (t.orgRev / maxTrend) * 70;
              return (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                  <div style={{ width: "100%", height: 80, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", position: "relative" }}>
                    <div style={{ position: "absolute", bottom: 0, left: "10%", width: "35%", height: orgH, borderRadius: "2px 2px 0 0", background: C.indigo, opacity: 0.3 }} />
                    <div style={{ position: "absolute", bottom: 0, right: "10%", width: "35%", height: aiH, borderRadius: "2px 2px 0 0", background: `linear-gradient(180deg, ${C.green}bb, ${C.green}50)` }} />
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 7, color: C.dim }}>{t.month}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: C.green }} /><span style={{ fontFamily: mono, fontSize: 7, color: C.dim }}>AI Revenue</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: C.indigo, opacity: 0.3 }} /><span style={{ fontFamily: mono, fontSize: 7, color: C.dim }}>Organic Revenue</span></div>
          </div>
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────
  // LANDING PAGE PERFORMANCE
  // ─────────────────────────────────────────────────────────────────────────
  const renderLandingPages = () => {
    const blogs = LANDING_PAGES.filter(p => p.type === "Blog");
    const totalBlogRev = blogs.reduce((s, p) => s + p.revenue, 0);
    const totalBlogConv = blogs.reduce((s, p) => s + p.conversions, 0);
    const generatedBlogs = blogs.filter(p => p.generated);
    const generatedRev = generatedBlogs.reduce((s, p) => s + p.revenue, 0);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Blog Performance Summary */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, animation: "fadeUp 0.4s ease both" }}>
          {[
            { label: "Generated Blog Revenue", value: formatCurrency(generatedRev), color: C.green, sub: `${generatedBlogs.length} blogs by AI Content Gen` },
            { label: "Total Blog Revenue", value: formatCurrency(totalBlogRev), color: C.head, sub: `${blogs.length} blog pages` },
            { label: "Blog Conversions", value: totalBlogConv, color: C.amber, sub: "total blog conversions" },
            { label: "Best Performer", value: formatCurrency(blogs[0]?.revenue || 0), color: C.cyanBright, sub: blogs[0]?.title.slice(0, 28) + "..." },
          ].map((k, i) => (
            <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>{k.label}</div>
              <div style={{ fontFamily: display, fontSize: 26, fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.value}</div>
              <div style={{ fontFamily: mono, fontSize: 9, color: C.body, marginTop: 4 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Page Table */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.15s both" }}>
          <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head, marginBottom: 3 }}>All Landing Pages by Revenue</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginBottom: 14 }}>BLOG CONTENT + CORE PAGES \u2014 SORTED BY REVENUE</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 52px 56px 56px 72px 48px 52px 48px", gap: 6, padding: "6px 10px", borderBottom: `1px solid ${C.border}` }}>
            {["Page", "Type", "Queries", "Clicks", "Revenue", "Conv%", "Vibe", "Trend"].map(h => (
              <div key={h} style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>{h}</div>
            ))}
          </div>

          {LANDING_PAGES.sort((a, b) => b.revenue - a.revenue).map((p, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr 52px 56px 56px 72px 48px 52px 48px",
              gap: 6, padding: "10px 10px", borderBottom: `1px solid ${C.border}`,
              background: p.generated ? C.greenDim : "transparent",
              borderLeft: p.generated ? `2px solid ${C.green}40` : "2px solid transparent",
            }}>
              <div>
                <div style={{ fontFamily: mono, fontSize: 10, color: C.head, lineHeight: 1.3, marginBottom: 2 }}>{p.title}</div>
                <div style={{ fontFamily: mono, fontSize: 8, color: C.dim }}>{p.url}</div>
              </div>
              <div>
                <span style={{ ...tagStyle(p.type === "Blog" ? (p.generated ? C.green : C.amber) : C.indigo), fontSize: 7, padding: "1px 4px" }}>
                  {p.generated ? "AI GEN" : p.type}
                </span>
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{p.queries}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{p.clicks.toLocaleString()}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 700 }}>{formatCurrency(p.revenue)}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: p.convRate >= 5 ? C.green : p.convRate >= 2 ? C.amber : C.red }}>{p.convRate}%</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: p.vibeScore >= 60 ? C.green : p.vibeScore >= 40 ? C.amber : C.red }}>{p.vibeScore}/100</div>
              <div style={{ fontFamily: mono, fontSize: 9, color: p.trend === "up" ? C.green : p.trend === "down" ? C.red : C.dim }}>
                {p.trend === "up" ? "↑ Rising" : p.trend === "down" ? "↓ Falling" : "→ Stable"}
              </div>
            </div>
          ))}

          {/* AI Generated callout */}
          <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 6, background: C.greenDim, border: `1px solid ${C.green}20`, display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 14, color: C.green }}>◈</span>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.green }}>
              AI-generated blogs are responsible for <strong>{formatCurrency(generatedRev)}</strong> in revenue ({((generatedRev / (totalBlogRev + LANDING_PAGES.filter(p => p.type === "Core").reduce((s, p) => s + p.revenue, 0)) * 100)).toFixed(1)}% of total). {generatedBlogs.length} generated blogs are outperforming {LANDING_PAGES.filter(p => !p.generated && p.type === "Blog").length} manual blog(s).
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────
  // QUERY-TO-CONVERSION FUNNEL
  // ─────────────────────────────────────────────────────────────────────────
  const renderFunnel = () => {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {FUNNEL_QUERIES.map((q, qi) => {
          const stages = [
            { label: "GSC Impressions", value: q.impressions, color: C.dim },
            { label: "GSC Clicks", value: q.clicks, color: C.cyanBright },
            { label: "GA4 Sessions", value: q.sessions, color: C.indigo },
            { label: "Conversions", value: q.conversions, color: C.amber },
            { label: "Revenue", value: q.revenue, color: C.green, isCurrency: true },
          ];
          const maxVal = q.impressions;
          const dropoffs = [
            { from: "Impr\u2192Click", rate: q.ctr, label: `${q.ctr}% CTR` },
            { from: "Click\u2192Sess", rate: q.clickToSess, label: `${q.clickToSess}% pass` },
            { from: "Sess\u2192Conv", rate: q.sessToConv, label: `${q.sessToConv}% conv` },
          ];
          const bottleneck = dropoffs.reduce((min, d) => d.rate < min.rate ? d : min, dropoffs[0]);

          return (
            <div key={qi} style={{
              background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20,
              animation: `fadeUp 0.5s ease ${qi * 80}ms both`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div>
                  <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: C.head }}>{q.query}</div>
                  <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginTop: 2 }}>FULL FUNNEL: IMPRESSION \u2192 REVENUE</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: display, fontSize: 20, fontWeight: 900, color: C.green }}>{formatCurrency(q.revenue)}</div>
                  <div style={{ fontFamily: mono, fontSize: 8, color: C.dim }}>END REVENUE</div>
                </div>
              </div>

              {/* Funnel bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 12 }}>
                {stages.map((s, si) => {
                  const width = s.isCurrency ? Math.max(8, (s.value / maxVal) * 100 * 15) : Math.max(8, (s.value / maxVal) * 100);
                  return (
                    <div key={si} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, minWidth: 80, textAlign: "right", letterSpacing: 0.5 }}>{s.label}</div>
                      <div style={{ flex: 1, position: "relative", height: 22 }}>
                        <div style={{
                          width: `${Math.min(100, width)}%`, height: "100%", borderRadius: 4,
                          background: `linear-gradient(90deg, ${s.color}60, ${s.color}25)`,
                          border: `1px solid ${s.color}30`,
                          display: "flex", alignItems: "center", paddingLeft: 8, transition: "width 0.6s ease",
                        }}>
                          <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 700, color: s.color }}>
                            {s.isCurrency ? formatCurrency(s.value) : s.value.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      {si < stages.length - 1 && si < dropoffs.length && (
                        <div style={{ fontFamily: mono, fontSize: 8, color: dropoffs[si].rate < 3 ? C.red : dropoffs[si].rate < 50 ? C.amber : C.body, minWidth: 60 }}>
                          {dropoffs[si].label}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottleneck callout */}
              <div style={{
                padding: "8px 12px", borderRadius: 6, display: "flex", gap: 8, alignItems: "center",
                background: bottleneck.rate < 3 ? C.redDim : C.amberDim,
                border: `1px solid ${bottleneck.rate < 3 ? C.red : C.amber}20`,
              }}>
                <span style={{ fontSize: 12, color: bottleneck.rate < 3 ? C.red : C.amber }}>▼</span>
                <div style={{ fontFamily: mono, fontSize: 9, color: bottleneck.rate < 3 ? C.red : C.amber }}>
                  Bottleneck: <strong>{bottleneck.from}</strong> at {bottleneck.rate}% \u2014 {bottleneck.rate < 3 ? "Landing page or content needs optimization" : bottleneck.from.includes("CTR") ? "Improve title/meta for better click-through" : "Session quality needs improvement"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────
  // CONTENT GAP ANALYSIS
  // ─────────────────────────────────────────────────────────────────────────
  const renderContentGaps = () => {
    const highPriority = CONTENT_GAPS.filter(g => g.priority === "High");
    const totalOpp = CONTENT_GAPS.reduce((s, g) => s + g.estRevenue, 0);
    const noContent = CONTENT_GAPS.filter(g => !g.hasContent);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Summary */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, animation: "fadeUp 0.4s ease both" }}>
          {[
            { label: "Total Revenue Opportunity", value: formatCurrency(totalOpp) + "/mo", color: C.green },
            { label: "Content Gaps Found", value: CONTENT_GAPS.length, color: C.amber },
            { label: "No Content Yet", value: noContent.length, color: C.red },
            { label: "High Priority", value: highPriority.length, color: C.cyanBright },
          ].map((k, i) => (
            <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>{k.label}</div>
              <div style={{ fontFamily: display, fontSize: 26, fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Gap Table */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20, animation: "fadeUp 0.5s ease 0.15s both" }}>
          <div style={{ fontFamily: display, fontSize: 16, fontWeight: 800, color: C.head, marginBottom: 3 }}>Content Gap Analysis</div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginBottom: 14 }}>QUERIES WHERE COMPETITORS APPEAR IN AI RESULTS BUT YOU DON\u2019T</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 88px 52px 52px 70px 72px 58px 58px", gap: 6, padding: "6px 10px", borderBottom: `1px solid ${C.border}` }}>
            {["Query", "Competitor", "Their", "Yours", "Volume", "Est. Rev", "Diff.", "Priority"].map(h => (
              <div key={h} style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>{h}</div>
            ))}
          </div>

          {CONTENT_GAPS.sort((a, b) => b.estRevenue - a.estRevenue).map((g, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr 88px 52px 52px 70px 72px 58px 58px",
              gap: 6, padding: "10px 10px", borderBottom: `1px solid ${C.border}`,
              borderLeft: g.priority === "High" ? `2px solid ${C.red}60` : "2px solid transparent",
            }}>
              <div>
                <div style={{ fontFamily: mono, fontSize: 10, color: C.head }}>{g.query}</div>
                {!g.hasContent && <span style={{ ...tagStyle(C.red), fontSize: 7, padding: "1px 4px", marginTop: 2 }}>NO CONTENT</span>}
                {g.hasContent && <span style={{ ...tagStyle(C.amber), fontSize: 7, padding: "1px 4px", marginTop: 2 }}>WEAK CONTENT</span>}
              </div>
              <div style={{ fontFamily: mono, fontSize: 9, color: C.body }}>{g.compBrand}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.red, fontWeight: 600 }}>{g.compVis}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: g.yourVis > 0 ? C.amber : C.dim }}>{g.yourVis || "\u2014"}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.body }}>{g.estVolume.toLocaleString()}</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 700 }}>{formatCurrency(g.estRevenue)}/mo</div>
              <div><span style={{ ...tagStyle(g.difficulty === "Low" ? C.green : g.difficulty === "Medium" ? C.amber : C.red), fontSize: 7, padding: "1px 4px" }}>{g.difficulty}</span></div>
              <div><span style={{ ...tagStyle(g.priority === "High" ? C.red : g.priority === "Medium" ? C.amber : C.dim), fontSize: 7, padding: "1px 4px" }}>{g.priority}</span></div>
            </div>
          ))}

          <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 6, background: C.cyanDim, border: `1px solid ${C.cyanBright}20`, display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 14, color: C.cyanBright }}>◇</span>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.cyanBright }}>
              <strong>{noContent.length} queries</strong> have zero content \u2014 create blog posts via AI Content Generation to capture <strong>{formatCurrency(noContent.reduce((s, g) => s + g.estRevenue, 0))}/mo</strong> in potential revenue. These are queries where competitors already rank in AI results.
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────
  // DECAY ALERTS
  // ─────────────────────────────────────────────────────────────────────────
  const renderDecayAlerts = () => {
    const totalRevAtRisk = DECAY_ALERTS.reduce((s, d) => s + Math.abs(d.revDelta), 0);
    const criticalCount = DECAY_ALERTS.filter(d => d.severity === "critical").length;

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Alert banner */}
        <div style={{
          background: C.redDim, border: `1px solid ${C.red}30`, borderRadius: 10, padding: "16px 20px",
          display: "flex", justifyContent: "space-between", alignItems: "center", animation: "fadeUp 0.4s ease both",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22, color: C.red }}>▼</span>
            <div>
              <div style={{ fontFamily: display, fontSize: 17, fontWeight: 800, color: C.red }}>Revenue at Risk: {formatCurrency(totalRevAtRisk)}/mo</div>
              <div style={{ fontFamily: mono, fontSize: 10, color: C.body, marginTop: 2 }}>{DECAY_ALERTS.length} queries declining \u2014 {criticalCount} critical</div>
            </div>
          </div>
          <div style={{ fontFamily: mono, fontSize: 9, color: C.dim }}>DATA FROM GSC + GA4</div>
        </div>

        {/* Alert cards */}
        {DECAY_ALERTS.sort((a, b) => Math.abs(b.revDelta) - Math.abs(a.revDelta)).map((alert, i) => {
          const sevColor = alert.severity === "critical" ? C.red : alert.severity === "warning" ? C.amber : C.dim;
          const sevBg = alert.severity === "critical" ? C.redDim : alert.severity === "warning" ? C.amberDim : "rgba(255,255,255,0.02)";

          return (
            <div key={i} style={{
              background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20,
              borderLeft: `3px solid ${sevColor}`, animation: `fadeUp 0.5s ease ${i * 60}ms both`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ ...tagStyle(sevColor), fontSize: 7 }}>{alert.severity.toUpperCase()}</span>
                    <span style={{ fontFamily: mono, fontSize: 9, color: C.dim }}>Declining for {alert.daysSinceDecay} days</span>
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 12, fontWeight: 600, color: C.head }}>{alert.query}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: display, fontSize: 22, fontWeight: 900, color: C.red }}>-{formatCurrency(Math.abs(alert.revDelta))}</div>
                  <div style={{ fontFamily: mono, fontSize: 8, color: C.dim }}>REVENUE LOST/MO</div>
                </div>
              </div>

              {/* Metrics comparison */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 12 }}>
                {[
                  { label: "Position", prev: alert.prevPos.toFixed(1), curr: alert.currPos.toFixed(1), delta: alert.posDelta.toFixed(1), bad: true },
                  { label: "Monthly Clicks", prev: alert.prevClicks, curr: alert.currClicks, delta: alert.currClicks - alert.prevClicks, bad: true },
                  { label: "Monthly Revenue", prev: formatCurrency(alert.prevRev), curr: formatCurrency(alert.currRev), delta: formatCurrency(alert.revDelta), bad: true },
                ].map((m, mi) => (
                  <div key={mi} style={{ background: C.bgRaised, borderRadius: 6, padding: "10px 12px" }}>
                    <div style={{ fontFamily: mono, fontSize: 7, color: C.dim, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{m.label}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                      <span style={{ fontFamily: mono, fontSize: 10, color: C.dim, textDecoration: "line-through" }}>{m.prev}</span>
                      <span style={{ fontFamily: mono, fontSize: 8, color: C.red }}>\u2192</span>
                      <span style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: C.red }}>{m.curr}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cause + action */}
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1, padding: "8px 12px", borderRadius: 6, background: sevBg, border: `1px solid ${sevColor}15` }}>
                  <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, letterSpacing: 1, textTransform: "uppercase", marginBottom: 3 }}>LIKELY CAUSE</div>
                  <div style={{ fontFamily: mono, fontSize: 10, color: sevColor, fontWeight: 600 }}>{alert.cause}</div>
                </div>
                <div style={{ flex: 1, padding: "8px 12px", borderRadius: 6, background: C.greenDim, border: `1px solid ${C.green}15` }}>
                  <div style={{ fontFamily: mono, fontSize: 8, color: C.dim, letterSpacing: 1, textTransform: "uppercase", marginBottom: 3 }}>RECOMMENDED ACTION</div>
                  <div style={{ fontFamily: mono, fontSize: 10, color: C.green, fontWeight: 600 }}>
                    {alert.cause.includes("Competitor") ? "Publish updated content via AI Content Gen" :
                     alert.cause.includes("freshness") ? "Refresh blog with latest data + republish" :
                     alert.cause.includes("deindexed") ? "Check Search Console for coverage errors" :
                     "Monitor for 7 more days, optimize meta tags"}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────
  // SETTINGS PAGE (placeholder showing GA4/GSC connect)
  // ─────────────────────────────────────────────────────────────────────────
  const renderSettings = () => (
    <div style={{ padding: "28px 28px" }}>
      <div style={{ fontFamily: display, fontSize: 24, fontWeight: 900, color: C.head, marginBottom: 4 }}>Settings</div>
      <div style={{ fontFamily: mono, fontSize: 10, color: C.dim, marginBottom: 24 }}>MANAGE INTEGRATIONS AND DATA CONNECTIONS</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 700 }}>
        {[
          { name: "Google Analytics 4", desc: "Track actual revenue, sessions, conversions from AI search", color: "#4285f4", connected: true, scope: "analytics.readonly" },
          { name: "Google Search Console", desc: "Real search volumes, rankings, CTR, opportunity keywords", color: "#34a853", connected: true, scope: "webmasters.readonly" },
        ].map((int, i) => (
          <div key={i} style={{
            background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20,
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: C.head }}>{int.name}</div>
              <span style={tagStyle(int.connected ? C.green : C.dim)}>{int.connected ? "CONNECTED" : "DISCONNECTED"}</span>
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: C.body, lineHeight: 1.6, marginBottom: 14 }}>{int.desc}</div>
            <div style={{ fontFamily: mono, fontSize: 9, color: C.dim, marginBottom: 12 }}>Scope: {int.scope}</div>
            <button style={{
              fontFamily: display, fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase",
              padding: "8px 18px", borderRadius: 6, cursor: "pointer",
              background: int.connected ? "rgba(255,255,255,0.04)" : int.color,
              color: int.connected ? C.body : "#fff",
              border: `1px solid ${int.connected ? C.border : int.color}`,
            }}>
              {int.connected ? "Disconnect" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // PLACEHOLDER PAGES
  // ─────────────────────────────────────────────────────────────────────────
  const renderPlaceholder = (title) => (
    <div style={{ padding: "28px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, color: C.dim, marginBottom: 12 }}>◎</div>
        <div style={{ fontFamily: display, fontSize: 22, fontWeight: 800, color: C.head, marginBottom: 6 }}>{title}</div>
        <div style={{ fontFamily: mono, fontSize: 11, color: C.dim }}>This section is part of the existing platform</div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // REVENUE INTELLIGENCE MAIN CONTENT
  // ─────────────────────────────────────────────────────────────────────────
  const renderRevenueContent = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Revenue Header + Status */}
      <div style={{
        padding: "16px 24px 0", borderBottom: `1px solid ${C.border}`,
        background: "rgba(7,8,10,0.6)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: display, fontSize: 22, fontWeight: 900, color: C.head, letterSpacing: 0.3 }}>Revenue Intelligence</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 5, padding: "4px 10px",
              background: C.greenDim, border: `1px solid ${C.green}30`, borderRadius: 5,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: C.green, animation: "pulse 2s infinite" }} />
              <span style={{ fontFamily: mono, fontSize: 8, color: C.green, fontWeight: 700, letterSpacing: 1 }}>LEVEL 2</span>
            </div>
            <span style={tagStyle(C.indigo)}>GA4</span>
            <span style={tagStyle(C.cyanBright)}>GSC</span>
          </div>
        </div>
        {/* Sub Tabs */}
        <div style={{ display: "flex", gap: 1, overflowX: "auto", scrollbarWidth: "none" }}>
          {subTabs.map(t => (
            <button key={t.id} onClick={() => setActiveSubTab(t.id)} style={{
              fontFamily: mono, fontSize: 9, fontWeight: 600, letterSpacing: 0.3,
              padding: "8px 11px", border: "none", cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
              background: activeSubTab === t.id ? C.bgCard : "transparent",
              color: activeSubTab === t.id ? C.green : C.dim,
              borderBottom: activeSubTab === t.id ? `2px solid ${C.green}` : "2px solid transparent",
              transition: "all 0.15s", display: "flex", alignItems: "center", gap: 4,
            }}>
              <span style={{ fontSize: 10 }}>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px 32px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {activeSubTab === "overview" && <>
            {renderKPIs()}
            {renderChart()}
          </>}
          {activeSubTab === "queries" && <>{renderKPIs()}{renderTopQueries()}{renderOpportunities()}</>}
          {activeSubTab === "ai-vs-organic" && <>{renderAIvsOrganic()}</>}
          {activeSubTab === "pages" && <>{renderLandingPages()}</>}
          {activeSubTab === "funnel" && <>{renderFunnel()}</>}
          {activeSubTab === "gaps" && <>{renderContentGaps()}</>}
          {activeSubTab === "decay" && <>{renderDecayAlerts()}</>}
          {activeSubTab === "competitors" && <>{renderKPIs()}{renderCompetitors()}</>}
          {activeSubTab === "sources" && <>{renderKPIs()}{renderAISources()}</>}
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  // ROOT LAYOUT
  // ─────────────────────────────────────────────────────────────────────────
  const pageContent = {
    "control-center": () => renderPlaceholder("Control Center"),
    "query-discovery": () => renderPlaceholder("AI Query Discovery™"),
    "deep-prompt": () => renderPlaceholder("AI Deep Prompt Analysis™"),
    "monitoring": () => renderPlaceholder("AI Monitoring™"),
    "revenue-overview": renderRevenueContent,
    "content-gen": () => renderPlaceholder("AI Content Generation"),
    "settings": renderSettings,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg, fontFamily: mono }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;700&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.dim}; border-radius: 2px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
      `}</style>

      {renderSidebar()}

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh", overflow: "hidden" }}>
        {(pageContent[activePage] || (() => renderPlaceholder("Page")))()}
      </div>
    </div>
  );
}
