import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ideaGenerator.css";

const INDUSTRIES = [
  "FinTech",
  "EdTech",
  "HealthTech",
  "SaaS / B2B",
  "D2C / E-commerce",
  "AI & Automation",
  "AgriTech",
  "Creator Economy"
];

const AUDIENCES = [
  "College Students & Gen-Z",
  "Local Shops & SMBs",
  "Working Professionals",
  "Remote Teams & Startups",
  "Tier-2 & Tier-3 Cities"
];

const MODELS = [
  "SaaS Subscription",
  "Two-Sided Marketplace",
  "Micro-SaaS / AI Tool",
  "D2C Brand",
  "Freemium + Commission"
];

const BUDGETS = [
  "Zero-Cost Bootstrapped",
  "Side Project (< $500)",
  "VC-Scale Venture"
];

const METRIC_HINTS = {
  CAC: "Customer Acquisition Cost — total sales & marketing spend to get 1 paying user.",
  LTV: "Lifetime Value — total revenue/profit expected from a customer over time.",
  "Churn Rate": "Percentage of users who cancel or stop using the product each month.",
  MRR: "Monthly Recurring Revenue — predictable subscription revenue every month.",
  ARR: "Annual Recurring Revenue — MRR × 12.",
  PMF: "Product-Market Fit — strong organic pull where users rely on your product.",
  "Burn Rate": "Net cash spent each month before reaching profitability.",
  Runway: "How many months your startup can survive with current cash.",
  USP: "Unique Selling Proposition — the core edge making you different.",
  API: "Application Programming Interface — tracks external AI/data usage costs.",
  KPI: "Key Performance Indicator — primary operational success metric.",
  Retention: "Percentage of users who return consistently week after week."
};

const IDEA_BLUEPRINTS = {
  FinTech: {
    prefixes: ["Fin", "Rupee", "Ledger", "Cash", "Pay", "Mint"],
    suffixes: ["Flow", "Pulse", "Vault", "Pilot", "Nest", "Set"],
    problems: [
      "struggle to track irregular cash flow, tax/GST filings, and hidden payment fees across multiple apps",
      "lose money every month due to delayed invoice settlements and zero automated expense forecasting"
    ],
    mvps: [
      "WhatsApp-first receipt scanner + automated weekly cash-flow & runway dashboard built with no-code + payment webhooks",
      "Single-link smart invoicing tool that auto-sends polite payment reminders and reconciles UPI/bank statements"
    ],
    risks: [
      { risk: "Trust & financial data privacy concerns", fix: "Start with read-only CSV/statement uploads before asking for live bank permissions." },
      { risk: "Regulatory & compliance hurdles", fix: "Partner with a licensed payment gateway (Razorpay/Stripe) instead of holding user funds." }
    ],
    metrics: ["CAC", "LTV", "Churn Rate", "MRR"]
  },
  EdTech: {
    prefixes: ["Skill", "Learn", "Cohort", "Mentor", "Prep", "Mind"],
    suffixes: ["Forge", "Verse", "Path", "Sprint", "Lab", "Loop"],
    problems: [
      "buy recorded video courses they never finish because there is zero accountability or real-world project feedback",
      "cannot bridge the gap between textbook theory and practical job/interview skills in a simple, relatable format"
    ],
    mvps: [
      "14-day micro-cohort platform on Discord/WhatsApp with daily 15-minute practical challenges and peer reviews",
      "AI mock-interviewer + portfolio builder that turns completed mini-projects into verified proof-of-work"
    ],
    risks: [
      { risk: "Low course completion & high churn", fix: "Keep lessons under 10 minutes with daily streak accountability and peer groups." },
      { risk: "High paid-ad CAC in EdTech", fix: "Use free micro-assessments or cheat-sheets on YouTube/LinkedIn to acquire organically." }
    ],
    metrics: ["CAC", "Churn Rate", "PMF", "ARR"]
  },
  HealthTech: {
    prefixes: ["Care", "Vital", "Heal", "Medi", "Fit", "Well"],
    suffixes: ["Sync", "Track", "Bridge", "Aid", "Sense", "Loop"],
    problems: [
      "have scattered prescriptions, lab reports, and zero personalized preventive follow-ups after doctor visits",
      "skip regular health checkups and medication schedules due to confusing medical jargon and expensive consultations"
    ],
    mvps: [
      "Upload-a-report web app that translates complex lab PDFs into plain-language action steps and diet reminders",
      "Automated WhatsApp medication & habit check-in bot paired with affordable tele-consultations"
    ],
    risks: [
      { risk: "Medical accuracy & liability", fix: "Frame insights as educational summaries and add clear 'consult a doctor' disclaimers." },
      { risk: "Low daily habit retention", fix: "Deliver reminders inside WhatsApp instead of forcing users to open a separate app." }
    ],
    metrics: ["Retention", "CAC", "LTV", "PMF"]
  },
  "SaaS / B2B": {
    prefixes: ["Ops", "Flow", "Stack", "Metric", "Auto", "Sync"],
    suffixes: ["HQ", "Grid", "OS", "Desk", "Pilot", "Base"],
    problems: [
      "waste 8+ hours a week copying data manually between spreadsheets, WhatsApp messages, and legacy billing tools",
      "lack an affordable, zero-training workflow tool tailored specifically for small teams without dedicated IT staff"
    ],
    mvps: [
      "Single-purpose Chrome extension + clean web dashboard that automates their #1 repetitive spreadsheet workflow",
      "Lightweight client portal with shared task tracking, automated status updates, and 1-click invoicing"
    ],
    risks: [
      { risk: "Slow B2B sales cycles", fix: "Offer a self-serve 14-day trial that delivers value within 5 minutes of signup." },
      { risk: "Building too many features early", fix: "Pre-sell to 5 paying pilot companies before building secondary integrations." }
    ],
    metrics: ["MRR", "ARR", "CAC", "Churn Rate"]
  },
  "D2C / E-commerce": {
    prefixes: ["Pure", "Craft", "Urban", "True", "Root", "Kala"],
    suffixes: ["Box", "Co", "Goods", "Origin", "Supply", "Cart"],
    problems: [
      "cannot find transparent, clean-ingredient everyday products priced fairly without inflated retail middleman markups",
      "face high return rates and quality distrust when shopping online from unverified marketplace sellers"
    ],
    mvps: [
      "Curated 3-SKU starter kit launched via Shopify + Instagram Reels & WhatsApp ordering before custom packaging",
      "Subscription refill pack tested with 50 early community buyers via pre-orders to validate repeat demand"
    ],
    risks: [
      { risk: "Rising Meta/Google ad costs eating margins", fix: "Focus on bundle AOV (>₹999 / $35) and creator/UGC content before scaling paid ads." },
      { risk: "High COD returns & inventory lock-up", fix: "Offer small prepaid discounts and keep initial batches small (50–100 units)." }
    ],
    metrics: ["CAC", "LTV", "Burn Rate", "USP"]
  },
  "AI & Automation": {
    prefixes: ["Prompt", "Agent", "Neuro", "Auto", "Copilot", "Nova"],
    suffixes: ["Desk", "Ops", "Craft", "Mind", "Forge", "X"],
    problems: [
      "get overwhelmed by generic AI chat tools and just want one reliable button that completes their specific daily task",
      "spend hours writing repetitive customer replies, proposals, and reports with inconsistent quality"
    ],
    mvps: [
      "Focused single-workflow AI web app with pre-tuned templates, brand-tone memory, and 1-click export",
      "Automated inbox/ticket triaging assistant that drafts responses and flags urgent requests in Slack or WhatsApp"
    ],
    risks: [
      { risk: "Thin 'ChatGPT wrapper' easily copied", fix: "Own the workflow integration, user history, and domain-specific templates." },
      { risk: "API token costs compressing margins", fix: "Use lightweight fast models for routine tasks and enforce fair monthly usage tiers." }
    ],
    metrics: ["MRR", "API", "Churn Rate", "LTV"]
  },
  AgriTech: {
    prefixes: ["Kisan", "Crop", "Soil", "Harvest", "Agro", "Farm"],
    suffixes: ["Link", "Sense", "Mandi", "Pulse", "Care", "Grid"],
    problems: [
      "lose 15–25% of potential income to unpredictable mandi pricing, middlemen commissions, and late crop-disease detection",
      "lack real-time localized weather, soil health, and direct B2B buyer discovery in their local language"
    ],
    mvps: [
      "Voice-first local-language app where users snap a leaf photo for instant disease tips + daily nearby mandi price alerts",
      "Direct farm-to-restaurant/retailer aggregation WhatsApp catalog with scheduled pickup slots"
    ],
    risks: [
      { risk: "Low smartphone literacy or patchy internet", fix: "Support offline caching, voice notes, and WhatsApp/IVR fallback." },
      { risk: "Logistics & perishability losses", fix: "Start within a single 30 km cluster to prove unit economics before expanding." }
    ],
    metrics: ["CAC", "Runway", "PMF", "KPI"]
  },
  "Creator Economy": {
    prefixes: ["Fan", "Clip", "Creator", "Studio", "Vibe", "Drop"],
    suffixes: ["Deck", "Club", "Mint", "Stack", "Hub", "Cast"],
    problems: [
      "rely 100% on unpredictable social algorithms and brand sponsorships instead of owning direct recurring revenue from fans",
      "spend more time editing, invoicing brands, and managing links than actually creating content"
    ],
    mvps: [
      "All-in-one digital product storefront + paid newsletter/community page launched in 48 hours with instant payouts",
      "Automated short-form clip repurposer + sponsor media-kit generator that updates live follower stats"
    ],
    risks: [
      { risk: "Creators churn if they don't make money quickly", fix: "Provide ready-to-sell digital templates so creators earn their first sale in week 1." },
      { risk: "Crowded link-in-bio market", fix: "Specialize deeply for one niche (e.g., finance educators, fitness coaches, or podcasters)." }
    ],
    metrics: ["MRR", "Churn Rate", "USP", "LTV"]
  }
};

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateLocalIdea({ industry, audience, model, budget, customTopic, twist = "" }) {
  const blueprint = IDEA_BLUEPRINTS[industry] || IDEA_BLUEPRINTS["SaaS / B2B"];
  const name = `${pickRandom(blueprint.prefixes)}${pickRandom(blueprint.suffixes)}`;
  const problemCore = pickRandom(blueprint.problems);
  const mvpCore = pickRandom(blueprint.mvps);

  const topicParts = [];
  if (customTopic.trim()) topicParts.push(`focused on "${customTopic.trim()}"`);
  if (twist === "ai") topicParts.push("powered by an automated AI copilot");

  const topicFocus = topicParts.length > 0 ? ` (${topicParts.join(", ")})` : "";

  const pricingMap = {
    "SaaS Subscription": { price: "$19/mo (₹499/mo India tier)", breakeven: "~120 paying users for $2k+ MRR" },
    "Two-Sided Marketplace": { price: "12% platform fee per order", breakeven: "~350 monthly transactions" },
    "Micro-SaaS / AI Tool": { price: "$15/mo or $49 lifetime early-bird", breakeven: "~140 active subscribers" },
    "D2C Brand": { price: "$35 avg order + 20% repeat bundle", breakeven: "~200 monthly orders at 55% gross margin" },
    "Freemium + Commission": { price: "Free core + $12/mo Pro", breakeven: "3–5% free-to-paid conversion on 5k users" }
  };

  const monetizationMap = {
    "SaaS Subscription": `Tiered monthly subscription with a 14-day free trial and annual discount for ${audience}.`,
    "Two-Sided Marketplace": "10–15% transaction commission per booking/order plus promoted listings for verified suppliers.",
    "Micro-SaaS / AI Tool": "Usage-based credits or flat monthly Pro plan with smart caps to keep AI API margins >75%.",
    "D2C Brand": "High-margin direct sales + auto-ship subscription refills to keep LTV:CAC ratio above 3:1.",
    "Freemium + Commission": "Free core utility for viral word-of-mouth, monetizing pro analytics + partner referral fees."
  };

  const gtmMap = {
    "Zero-Cost Bootstrapped": `DM 50 ${audience} on LinkedIn/WhatsApp communities, run 10 problem interviews, and build in public on X/YouTube.`,
    "Side Project (< $500)": `Partner with 5 micro-creators serving ${audience} and test $50 high-intent search/social ads.`,
    "VC-Scale Venture": `Launch a free viral mini-tool as a lead magnet, onboard 10 design partners, and prove rapid PMF before raising seed capital.`
  };

  const pricingInfo = pricingMap[model] || pricingMap["SaaS Subscription"];

  // Deterministic + varied score breakdown
  const speedBase = budget === "Zero-Cost Bootstrapped" ? 90 : budget === "Side Project (< $500)" ? 86 : 76;
  const revenueBase = model.includes("SaaS") || model.includes("Micro-SaaS") ? 89 : 82;
  const demandBase = customTopic.trim() ? 88 : 83;
  const moatBase = twist === "ai" ? 84 : 78;

  const scoreBreakdown = {
    demand: Math.min(96, demandBase + Math.floor(Math.random() * 7)),
    speed: Math.min(97, speedBase + Math.floor(Math.random() * 6)),
    revenue: Math.min(95, revenueBase + Math.floor(Math.random() * 6)),
    moat: Math.min(94, moatBase + Math.floor(Math.random() * 8))
  };

  const readinessScore = Math.round(
    (scoreBreakdown.demand + scoreBreakdown.speed + scoreBreakdown.revenue + scoreBreakdown.moat) / 4
  );

  const elevatorPitch = `We are building ${name}, a ${model.toLowerCase()} for ${audience.toLowerCase()} who ${problemCore}. Unlike bloated enterprise tools, ${name} lets users start in under 2 minutes${topicFocus} — monetizing via ${pricingInfo.price}.`;

  return {
    id: `${name}-${Date.now()}`,
    name,
    industry,
    audience,
    model,
    budget,
    tagline: `The ${model.toLowerCase()} helping ${audience.toLowerCase()} solve ${industry.toLowerCase()} bottlenecks${topicFocus}.`,
    problem: `${audience} frequently ${problemCore}${topicFocus}. Existing alternatives are either too expensive, overly complex, or poorly localized.`,
    solution: `${name} delivers a focused ${model} workflow${topicFocus} built for speed, plain language, and immediate ROI.`,
    mvp: twist === "ai" ? `${mvpCore} — enhanced with 1-click AI smart suggestions.` : mvpCore,
    monetization: monetizationMap[model] || monetizationMap["SaaS Subscription"],
    suggestedPricing: pricingInfo.price,
    breakevenGoal: pricingInfo.breakeven,
    gtm: gtmMap[budget] || gtmMap["Zero-Cost Bootstrapped"],
    metrics: blueprint.metrics,
    risks: blueprint.risks,
    elevatorPitch,
    scoreBreakdown,
    readinessScore,
    checklist: [
      { id: "c1", text: `Interview 10 ${audience.toLowerCase()} to validate the pain point`, done: false },
      { id: "c2", text: "Publish a 1-page waitlist / demo video before writing full backend code", done: false },
      { id: "c3", text: `Build only the core Week-1 MVP for ${name}`, done: false },
      { id: "c4", text: "Onboard first 5–10 users manually and collect feedback", done: false }
    ]
  };
}

function IdeaGenerator() {
  const [industry, setIndustry] = useState("SaaS / B2B");
  const [audience, setAudience] = useState("Local Shops & SMBs");
  const [model, setModel] = useState("SaaS Subscription");
  const [budget, setBudget] = useState("Zero-Cost Bootstrapped");
  const [customTopic, setCustomTopic] = useState("");

  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState("blueprint"); // 'blueprint' | 'business' | 'pitch'
  const [copiedId, setCopiedId] = useState(null);

  // History of ideas generated in this session
  const [history, setHistory] = useState(() => [
    generateLocalIdea({
      industry: "SaaS / B2B",
      audience: "Local Shops & SMBs",
      model: "SaaS Subscription",
      budget: "Zero-Cost Bootstrapped",
      customTopic: ""
    })
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const currentIdea = history[historyIndex];

  // Saved ideas persisted in localStorage
  const [savedIdeas, setSavedIdeas] = useState(() => {
    try {
      const stored = localStorage.getItem("startupverse_saved_ideas");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("startupverse_saved_ideas", JSON.stringify(savedIdeas));
    } catch {
      // ignore storage errors
    }
  }, [savedIdeas]);

  const pushNewIdea = (idea) => {
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, idea];
    });
    setHistoryIndex((prev) => prev + 1);
  };

  const runGenerator = async (overrides = {}) => {
    const params = {
      industry: overrides.industry ?? industry,
      audience: overrides.audience ?? audience,
      model: overrides.model ?? model,
      budget: overrides.budget ?? budget,
      customTopic: overrides.customTopic ?? customTopic,
      twist: overrides.twist ?? ""
    };

    setIsGenerating(true);

    // OPTIONAL REAL AI HOOK (connect your backend Gemini/OpenAI route at /api/generate-idea):
    /*
    try {
      const res = await fetch("/api/generate-idea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params)
      });
      if (res.ok) {
        const aiIdea = await res.json();
        pushNewIdea(aiIdea);
        setIsGenerating(false);
        return;
      }
    } catch {
      // Fallback to built-in engine below
    }
    */

    setTimeout(() => {
      pushNewIdea(generateLocalIdea(params));
      setIsGenerating(false);
    }, 450);
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    runGenerator();
  };

  const handleSurpriseMe = () => {
    const randIndustry = pickRandom(INDUSTRIES);
    const randAudience = pickRandom(AUDIENCES);
    const randModel = pickRandom(MODELS);
    const randBudget = pickRandom(BUDGETS);

    setIndustry(randIndustry);
    setAudience(randAudience);
    setModel(randModel);
    setBudget(randBudget);

    runGenerator({
      industry: randIndustry,
      audience: randAudience,
      model: randModel,
      budget: randBudget
    });
  };

  // 1-Click Pivot / Remix mutations
  const handlePivot = (type) => {
    if (type === "ai") {
      setModel("Micro-SaaS / AI Tool");
      runGenerator({ model: "Micro-SaaS / AI Tool", twist: "ai" });
    } else if (type === "b2b") {
      setIndustry("SaaS / B2B");
      setAudience("Local Shops & SMBs");
      runGenerator({ industry: "SaaS / B2B", audience: "Local Shops & SMBs" });
    } else {
      runGenerator();
    }
  };

  const toggleChecklistItem = (itemId) => {
    setHistory((prev) =>
      prev.map((idea, idx) => {
        if (idx !== historyIndex || !idea.checklist) return idea;
        return {
          ...idea,
          checklist: idea.checklist.map((c) =>
            c.id === itemId ? { ...c, done: !c.done } : c
          )
        };
      })
    );
  };

  const isCurrentSaved = savedIdeas.some(
    (item) => item.name === currentIdea.name && item.tagline === currentIdea.tagline
  );

  const toggleSaveIdea = (idea) => {
    setSavedIdeas((prev) => {
      const exists = prev.some(
        (item) => item.name === idea.name && item.tagline === idea.tagline
      );
      if (exists) {
        return prev.filter(
          (item) => !(item.name === idea.name && item.tagline === idea.tagline)
        );
      }
      return [idea, ...prev];
    });
  };

  const handleCopyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const formatFullPitch = (idea) =>
    [
      `# ${idea.name}`,
      `> ${idea.tagline}`,
      `\n**Industry:** ${idea.industry} | **Audience:** ${idea.audience} | **Model:** ${idea.model}`,
      `**Viability Score:** ${idea.readinessScore}/100`,
      `\n## 1. The Problem\n${idea.problem}`,
      `\n## 2. The Solution\n${idea.solution}`,
      `\n## 3. Week-1 MVP\n${idea.mvp}`,
      `\n## 4. Monetization\n${idea.monetization}\n- Pricing: ${idea.suggestedPricing || "Freemium / Tiered"}\n- Target: ${idea.breakevenGoal || "100 paying users"}`,
      `\n## 5. First 100 Users (GTM)\n${idea.gtm}`,
      `\n## 6. 30-Second Elevator Pitch\n${idea.elevatorPitch || idea.tagline}`,
      `\n**Key Metrics:** ${(idea.metrics || []).join(", ")}`
    ].join("\n");

  const handleExportMarkdown = (idea) => {
    const content = formatFullPitch(idea);
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${idea.name.toLowerCase()}-startup-blueprint.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scoreBreakdown = currentIdea.scoreBreakdown || {
    demand: 85,
    speed: 88,
    revenue: 84,
    moat: 80
  };

  return (
    <>
      <Navbar />
      <main>
        <div className="idea-page">
          {/* HERO */}
          <section className="hero">
            <div className="container">
              <p className="eyebrow">AI STARTUP STUDIO</p>
              <h1>
                Startup Idea <em>Generator</em>
              </h1>
              <p className="lead">
                Configure a market, audience, and business model to get an actionable startup blueprint — complete with MVP scope, pricing, risks, and a 30-second pitch.
              </p>
            </div>
          </section>

          {/* GENERATOR CONTROLS + RESULT */}
          <section className="idea-workspace">
            <div className="container idea-layout">
              {/* LEFT: CONTROLS FORM */}
              <form className="idea-form-card" onSubmit={handleGenerate}>
                <h2>Configure Your Startup</h2>

                <div className="form-group">
                  <label htmlFor="industrySelect">Industry / Domain</label>
                  <select
                    id="industrySelect"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="audienceSelect">Target Audience</label>
                  <select
                    id="audienceSelect"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                  >
                    {AUDIENCES.map((aud) => (
                      <option key={aud} value={aud}>
                        {aud}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="modelSelect">Business Model</label>
                  <select
                    id="modelSelect"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                  >
                    {MODELS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="budgetSelect">Starting Stage / Budget</label>
                  <select
                    id="budgetSelect"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="customTopicInput">
                    Optional Niche / Problem Keyword
                  </label>
                  <input
                    id="customTopicInput"
                    type="text"
                    placeholder="e.g. exam prep, kirana billing, clinic booking..."
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="generate-btn"
                    disabled={isGenerating}
                  >
                    {isGenerating ? "⚡ Generating Blueprint..." : "✨ Generate Idea"}
                  </button>
                  <button
                    type="button"
                    className="surprise-btn"
                    onClick={handleSurpriseMe}
                    disabled={isGenerating}
                  >
                    🎲 Surprise Me
                  </button>
                </div>
              </form>

              {/* RIGHT: GENERATED BLUEPRINT */}
              <div className={`idea-result-card ${isGenerating ? "loading" : ""}`}>
                {/* SESSION HISTORY BAR */}
                <div className="history-nav-bar">
                  <span className="history-counter">
                    Idea {historyIndex + 1} of {history.length}
                  </span>
                  <div className="history-nav-btns">
                    <button
                      type="button"
                      className="history-btn"
                      disabled={historyIndex === 0}
                      onClick={() => setHistoryIndex((i) => Math.max(0, i - 1))}
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      className="history-btn"
                      disabled={historyIndex === history.length - 1}
                      onClick={() =>
                        setHistoryIndex((i) => Math.min(history.length - 1, i + 1))
                      }
                    >
                      Next →
                    </button>
                  </div>
                </div>

                {/* HEADER */}
                <div className="idea-result-header">
                  <div>
                    <div className="idea-badges">
                      <span className="card-badge">{currentIdea.industry}</span>
                      <span className="idea-pill">{currentIdea.model}</span>
                      <span className="idea-score-pill">
                        Viability: {currentIdea.readinessScore}/100
                      </span>
                    </div>
                    <h2>{currentIdea.name}</h2>
                    <p className="idea-tagline">{currentIdea.tagline}</p>
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className={`action-icon-btn ${isCurrentSaved ? "favorited" : ""}`}
                      onClick={() => toggleSaveIdea(currentIdea)}
                      title={isCurrentSaved ? "Remove saved idea" : "Save idea"}
                    >
                      {isCurrentSaved ? "★" : "☆"}
                    </button>
                    <button
                      type="button"
                      className="action-icon-btn"
                      onClick={() =>
                        handleCopyText(formatFullPitch(currentIdea), currentIdea.id)
                      }
                      title="Copy full blueprint"
                    >
                      {copiedId === currentIdea.id ? "✓" : "📋"}
                    </button>
                    <button
                      type="button"
                      className="action-icon-btn"
                      onClick={() => handleExportMarkdown(currentIdea)}
                      title="Download as Markdown (.md)"
                    >
                      ⬇
                    </button>
                  </div>
                </div>

                {/* 4-BAR SCORE BREAKDOWN */}
                <div className="score-breakdown-grid">
                  {[
                    { label: "Market Demand", val: scoreBreakdown.demand },
                    { label: "MVP Speed", val: scoreBreakdown.speed },
                    { label: "Revenue Clarity", val: scoreBreakdown.revenue },
                    { label: "Defensibility", val: scoreBreakdown.moat }
                  ].map((s) => (
                    <div className="score-mini-item" key={s.label}>
                      <div className="score-mini-top">
                        <span>{s.label}</span>
                        <strong>{s.val}%</strong>
                      </div>
                      <div className="score-mini-track">
                        <div
                          className="score-mini-fill"
                          style={{ width: `${s.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 1-CLICK PIVOT / REMIX ROW */}
                <div className="pivot-row">
                  <span className="pivot-label">Remix:</span>
                  <button
                    type="button"
                    className="pivot-chip"
                    onClick={() => handlePivot("angle")}
                    disabled={isGenerating}
                  >
                    🔄 New Angle
                  </button>
                  <button
                    type="button"
                    className="pivot-chip"
                    onClick={() => handlePivot("ai")}
                    disabled={isGenerating}
                  >
                    🤖 Add AI Copilot
                  </button>
                  <button
                    type="button"
                    className="pivot-chip"
                    onClick={() => handlePivot("b2b")}
                    disabled={isGenerating}
                  >
                    💼 Pivot to B2B
                  </button>
                </div>

                {/* BLUEPRINT TABS */}
                <div className="blueprint-tabs">
                  <button
                    type="button"
                    className={`blueprint-tab ${activeTab === "blueprint" ? "active" : ""}`}
                    onClick={() => setActiveTab("blueprint")}
                  >
                    📋 Blueprint & MVP
                  </button>
                  <button
                    type="button"
                    className={`blueprint-tab ${activeTab === "business" ? "active" : ""}`}
                    onClick={() => setActiveTab("business")}
                  >
                    💰 Business & Metrics
                  </button>
                  <button
                    type="button"
                    className={`blueprint-tab ${activeTab === "pitch" ? "active" : ""}`}
                    onClick={() => setActiveTab("pitch")}
                  >
                    🎤 Pitch & Checklist
                  </button>
                </div>

                {/* TAB 1: BLUEPRINT & MVP */}
                {activeTab === "blueprint" && (
                  <div className="idea-blocks">
                    <div className="idea-block">
                      <h4>1. The Problem</h4>
                      <p>{currentIdea.problem}</p>
                    </div>
                    <div className="idea-block">
                      <h4>2. The Solution</h4>
                      <p>{currentIdea.solution}</p>
                    </div>
                    <div className="idea-block highlight">
                      <h4>3. Week-1 MVP Build</h4>
                      <p>{currentIdea.mvp}</p>
                    </div>
                    <div className="idea-block">
                      <h4>4. First 100 Users (GTM)</h4>
                      <p>{currentIdea.gtm}</p>
                    </div>
                  </div>
                )}

                {/* TAB 2: BUSINESS & METRICS */}
                {activeTab === "business" && (
                  <div className="idea-blocks">
                    <div className="idea-block">
                      <h4>Monetization Strategy</h4>
                      <p>{currentIdea.monetization}</p>
                    </div>

                    <div className="business-stats-pair">
                      <div className="idea-block">
                        <h4>Suggested Starter Pricing</h4>
                        <p className="stat-highlight">
                          {currentIdea.suggestedPricing || "$19/mo tiered SaaS"}
                        </p>
                      </div>
                      <div className="idea-block">
                        <h4>Early Milestone Target</h4>
                        <p className="stat-highlight">
                          {currentIdea.breakevenGoal || "~100 paying customers"}
                        </p>
                      </div>
                    </div>

                    <div className="idea-block">
                      <h4>Key Metrics to Track (Hover for meaning)</h4>
                      <div className="idea-metric-chips" style={{ marginTop: "8px" }}>
                        {(currentIdea.metrics || []).map((metric) => (
                          <span
                            key={metric}
                            className="metric-chip"
                            title={METRIC_HINTS[metric] || "Core startup metric"}
                          >
                            {metric} ⓘ
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: PITCH, RISKS & CHECKLIST */}
                {activeTab === "pitch" && (
                  <div className="idea-blocks">
                    <div className="idea-block highlight">
                      <div className="pitch-head">
                        <h4>30-Second Elevator Pitch</h4>
                        <button
                          type="button"
                          className="copy-pitch-mini"
                          onClick={() =>
                            handleCopyText(
                              currentIdea.elevatorPitch || currentIdea.tagline,
                              "elevator"
                            )
                          }
                        >
                          {copiedId === "elevator" ? "✓ Copied" : "Copy Pitch"}
                        </button>
                      </div>
                      <p>"{currentIdea.elevatorPitch || currentIdea.tagline}"</p>
                    </div>

                    {(currentIdea.risks || []).length > 0 && (
                      <div className="idea-block">
                        <h4>Top Risks & How to Avoid Them</h4>
                        <ul className="risk-list">
                          {currentIdea.risks.map((r, i) => (
                            <li key={i}>
                              <strong>Risk:</strong> {r.risk} <br />
                              <span className="risk-fix">
                                <strong>Fix:</strong> {r.fix}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(currentIdea.checklist || []).length > 0 && (
                      <div className="idea-block">
                        <h4>Week-1 Validation Checklist</h4>
                        <div className="checklist-items">
                          {currentIdea.checklist.map((item) => (
                            <label
                              key={item.id}
                              className={`checklist-row ${item.done ? "done" : ""}`}
                            >
                              <input
                                type="checkbox"
                                checked={item.done}
                                onChange={() => toggleChecklistItem(item.id)}
                              />
                              <span>{item.text}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* SAVED IDEAS SECTION */}
          {savedIdeas.length > 0 && (
            <section className="saved-ideas-section">
              <div className="container">
                <div className="saved-ideas-header">
                  <h2>⭐ Saved Startup Ideas ({savedIdeas.length})</h2>
                  <button
                    type="button"
                    className="reset-filters-link"
                    onClick={() => setSavedIdeas([])}
                  >
                    Clear all saved
                  </button>
                </div>

                <div className="saved-ideas-grid">
                  {savedIdeas.map((idea) => (
                    <div className="saved-idea-card" key={idea.id}>
                      <div className="saved-idea-top">
                        <span className="card-badge">{idea.industry}</span>
                        <div className="card-actions">
                          <button
                            type="button"
                            className="action-icon-btn"
                            onClick={() => handleCopyText(formatFullPitch(idea), idea.id)}
                            title="Copy pitch"
                          >
                            {copiedId === idea.id ? "✓" : "📋"}
                          </button>
                          <button
                            type="button"
                            className="action-icon-btn favorited"
                            onClick={() => toggleSaveIdea(idea)}
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                      <h3>{idea.name}</h3>
                      <p className="saved-idea-tagline">{idea.tagline}</p>
                      <p className="saved-idea-mvp">
                        <strong>MVP:</strong> {idea.mvp}
                      </p>
                      <button
                        type="button"
                        className="load-idea-btn"
                        onClick={() => {
                          pushNewIdea(idea);
                          setActiveTab("blueprint");
                        }}
                      >
                        Open Full Blueprint ↑
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default IdeaGenerator;