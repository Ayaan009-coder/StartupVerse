import { useState, useMemo, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./podcasts.css";

const TOPICS = [
  "All",
  "Bootstrapping",
  "D2C & Branding",
  "Fundraising",
  "Product & PMF",
  "Founder Mindset"
];

const INITIAL_EPISODES = [
  {
    id: "nikhil-figuring-out",
    monogram: "FO",
    accentTone: "amber",
    title: "Dropout to Billionaire: Building Zerodha Without VC Funding",
    guest: "Nikhil Kamath",
    role: "Co-founder, Zerodha",
    show: "Figuring Out · Raj Shamani",
    topic: "Bootstrapping",
    duration: "1h 15m",
    language: "Hinglish",
    summary:
      "How Zerodha scaled into India's largest brokerage through product trust, zero early ad spend, and relentless focus on profitability.",
    takeaways: [
      "Profitability gives founders freedom — you never have to chase growth at a loss.",
      "Solve a real pricing or friction gap 10x better than incumbents.",
      "Long-term compounding outperforms short-term hype in fintech."
    ],
    watchUrl: "https://www.youtube.com/watch?v=cpg78ouK54I"
  },
  {
    id: "wtf-d2c-brands",
    monogram: "WTF",
    accentTone: "mint",
    title: "WTF Goes Into Building a Consumer & D2C Brand in India",
    guest: "Nikhil Kamath, Kishore Biyani, Raj Shamani & Ananth Narayanan",
    role: "Founders & Investors Roundtable",
    show: "WTF is · Nikhil Kamath",
    topic: "D2C & Branding",
    duration: "3h 30m",
    language: "English",
    summary:
      "Deep dive into customer acquisition costs (CAC), retention curves, offline distribution, and why content is the modern moat for consumer brands.",
    takeaways: [
      "Distribution and brand storytelling matter as much as product quality.",
      "Track repeat purchase rate (LTV) before scaling paid acquisition.",
      "Start with a focused hero SKU rather than launching 20 products on day one."
    ],
    watchUrl: "https://www.youtube.com/watch?v=umtQ1OGe7Tk"
  },
  {
    id: "barbershop-d2c-mindset",
    monogram: "BS",
    accentTone: "amber",
    title: "Zero-to-One Execution & Building for Bharat Consumers",
    guest: "Shantanu Deshpande",
    role: "Founder, Bombay Shaving Company",
    show: "The BarberShop with Shantanu",
    topic: "Founder Mindset",
    duration: "1h 05m",
    language: "English / Hinglish",
    summary:
      "Candid conversations on surviving early rejections, hiring your first 10 operators, and cracking offline vs. online retail economics.",
    takeaways: [
      "Early founders must handle customer support and first sales personally.",
      "Startup culture in a 10-person team is defined by standards you enforce.",
      "Prove unit economics online before locking capital in offline retail."
    ],
    watchUrl: "https://www.youtube.com/watch?v=h1M2dtMGNX8"
  },
  {
    id: "yc-pmf-playbook",
    monogram: "YC",
    accentTone: "mint",
    title: "How to Find Product-Market Fit & Talk to Your First Users",
    guest: "Michael Seibel",
    role: "Managing Director, Y Combinator",
    show: "Y Combinator · UC Berkeley",
    topic: "Product & PMF",
    duration: "42m",
    language: "English",
    summary:
      "A tactical playbook for shipping a fast MVP, running unbiased user interviews, and recognizing real product-market pull.",
    takeaways: [
      "Launch an early version fast — real user behavior beats months of planning.",
      "Ask about past actions rather than hypothetical future interest.",
      "A small group of users who love your product beats thousands of passive signups."
    ],
    watchUrl: "https://www.youtube.com/watch?v=qypLB6fBvw4"
  },
  {
    id: "figuring-out-fundraising",
    monogram: "FO",
    accentTone: "amber",
    title: "How Investors Pick Startups to Fund, Pitch Decks & Valuation",
    guest: "Sasha Mirchandani & Raj Shamani",
    role: "Early-Stage Investors",
    show: "Figuring Out · Raj Shamani",
    topic: "Fundraising",
    duration: "58m",
    language: "Hinglish",
    summary:
      "What angel investors and VCs actually evaluate in an early pitch — market size (TAM), founder clarity, traction, and cap table discipline.",
    takeaways: [
      "Investors back founder clarity and market size over polished slide design.",
      "Protect your cap table — avoid giving away 30–40% in your first round.",
      "Raise capital on momentum and metrics, not when runway hits zero."
    ],
    watchUrl: "https://www.youtube.com/watch?v=WYUDi0TsxXs"
  },
  {
    id: "saas-from-india",
    monogram: "NS",
    accentTone: "mint",
    title: "Building Global B2B SaaS Products Out of India",
    guest: "Sharath Narayana",
    role: "2X SaaS Founder",
    show: "The Neon Show",
    topic: "Product & PMF",
    duration: "54m",
    language: "English",
    summary:
      "How lean Indian engineering teams build low-churn B2B SaaS products for global SMBs while maintaining healthy cash runway.",
    takeaways: [
      "Pick a high-frequency daily workflow and price for global willingness to pay.",
      "Content, SEO, and founder communities lower CAC compared to cold ads.",
      "Monitor monthly churn and net retention from your first 10 customers."
    ],
    watchUrl: "https://www.youtube.com/watch?v=37_Ams_-ceI"
  }
];

function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [key, state]);

  return [state, setState];
}

function isSafeHttpUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function extractYouTubeId(rawUrl) {
  if (!rawUrl || !isSafeHttpUrl(rawUrl)) return null;
  try {
    const url = new URL(rawUrl.trim());
    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      const vParam = url.searchParams.get("v");
      if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) {
        return vParam;
      }

      const parts = url.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live", "v"].includes(parts[0]) && parts[1]) {
        return /^[a-zA-Z0-9_-]{6,15}$/.test(parts[1]) ? parts[1] : null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

function getYouTubeThumbnail(videoId) {
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
}

const BookmarkIcon = ({ filled }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

const NoteIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

const INITIAL_NEW_EP = {
  title: "",
  guest: "",
  show: "",
  topic: "Founder Mindset",
  duration: "45m",
  language: "Hinglish",
  summary: "",
  watchUrl: ""
};

function Podcasts() {
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [filterMode, setFilterMode] = useState("all");
  const [expandedTakeawaysId, setExpandedTakeawaysId] = useState(null);
  const [openNoteId, setOpenNoteId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [modalEpisode, setModalEpisode] = useState(null);

  const [customEpisodes, setCustomEpisodes] = useLocalStorage(
    "startupverse_custom_podcasts",
    []
  );
  const [savedIds, setSavedIds] = useLocalStorage(
    "startupverse_saved_podcasts",
    []
  );
  const [watchedIds, setWatchedIds] = useLocalStorage(
    "startupverse_watched_podcasts",
    []
  );
  const [notes, setNotes] = useLocalStorage(
    "startupverse_podcast_notes",
    {}
  );

  const [newEp, setNewEp] = useState(INITIAL_NEW_EP);

  const previewYouTubeId = useMemo(
    () => extractYouTubeId(newEp.watchUrl),
    [newEp.watchUrl]
  );

  const allEpisodes = useMemo(() => {
    const combined = [...customEpisodes, ...INITIAL_EPISODES];
    return combined.map((ep) => {
      const ytId = ep.youtubeId || extractYouTubeId(ep.watchUrl);
      return {
        ...ep,
        youtubeId: ytId,
        thumbnailUrl: ep.thumbnailUrl || getYouTubeThumbnail(ytId)
      };
    });
  }, [customEpisodes]);

  const [featuredId, setFeaturedId] = useState(INITIAL_EPISODES[0].id);

  const featuredEpisode = useMemo(
    () => allEpisodes.find((e) => e.id === featuredId) || allEpisodes[0],
    [allEpisodes, featuredId]
  );

  useEffect(() => {
    if (!modalEpisode) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setModalEpisode(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalEpisode]);

  const toggleSaved = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleWatched = (id) => {
    setWatchedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNoteChange = (id, value) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  };

  const handleAddEpisode = (e) => {
    e.preventDefault();
    setUrlError("");

    if (!newEp.title.trim() || !newEp.watchUrl.trim()) return;

    if (!isSafeHttpUrl(newEp.watchUrl)) {
      setUrlError("Please enter a valid http:// or https:// URL.");
      return;
    }

    const ytId = extractYouTubeId(newEp.watchUrl);
    const showName = newEp.show.trim() || "Custom Podcast";
    const monogram = showName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");

    const created = {
      id: `custom-${Date.now()}`,
      monogram: monogram || "SV",
      accentTone: "amber",
      title: newEp.title.trim(),
      guest: newEp.guest.trim() || "Startup Founder",
      role: "Guest Founder",
      show: showName,
      topic: newEp.topic,
      duration: newEp.duration.trim() || "—",
      language: newEp.language.trim() || "Hinglish",
      summary: newEp.summary.trim() || "Saved episode in your personal library.",
      takeaways: [],
      watchUrl: newEp.watchUrl.trim(),
      youtubeId: ytId,
      thumbnailUrl: getYouTubeThumbnail(ytId),
      isCustom: true
    };

    setCustomEpisodes((prev) => [created, ...prev]);
    setFeaturedId(created.id);
    setNewEp(INITIAL_NEW_EP);
    setShowAddForm(false);
  };

  const removeCustomEpisode = (id) => {
    setCustomEpisodes((prev) => prev.filter((ep) => ep.id !== id));
    if (featuredId === id) {
      setFeaturedId(INITIAL_EPISODES[0].id);
    }
    if (expandedTakeawaysId === id) setExpandedTakeawaysId(null);
    if (openNoteId === id) setOpenNoteId(null);
    if (modalEpisode?.id === id) setModalEpisode(null);
  };

  const filteredEpisodes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allEpisodes.filter((ep) => {
      if (filterMode === "saved" && !savedIds.includes(ep.id)) return false;
      if (filterMode === "unwatched" && watchedIds.includes(ep.id)) return false;
      if (selectedTopic !== "All" && ep.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.guest.toLowerCase().includes(q) ||
        ep.show.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q)
      );
    });
  }, [allEpisodes, filterMode, savedIds, watchedIds, selectedTopic, search]);

  const watchedCount = allEpisodes.filter((ep) => watchedIds.includes(ep.id)).length;
  const watchedPercent =
    allEpisodes.length > 0 ? Math.round((watchedCount / allEpisodes.length) * 100) : 0;

  const modalYtId = modalEpisode
    ? modalEpisode.youtubeId || extractYouTubeId(modalEpisode.watchUrl)
    : null;

  return (
    <>
      <Navbar />
      <main>
        <div className="podcasts-page">
          {/* EDITORIAL HERO */}
          <section className="hero podcasts-hero">
            <div className="container">
              <div className="podcasts-hero-top">
                <div>
                  <p className="eyebrow">FOUNDER MEDIA LIBRARY</p>
                  <h1>
                    Founder <em>Podcasts</em>
                  </h1>
                  <p className="lead">
                    Curated conversations with top Indian and global founders — distilled into key lessons, watchlists, and personal study notes.
                  </p>
                </div>

                {/* COMPACT PROGRESS WIDGET */}
                <div className="podcast-stat-box">
                  <div className="podcast-stat-row">
                    <span className="stat-label">Episodes Completed</span>
                    <strong className="stat-value">
                      {watchedCount}/{allEpisodes.length}
                    </strong>
                  </div>
                  <div className="podcast-progress-track">
                    <div
                      className="podcast-progress-fill"
                      style={{ width: `${watchedPercent}%` }}
                    />
                  </div>
                  <div className="podcast-stat-foot">
                    <span>{watchedPercent}% complete</span>
                    {watchedCount > 0 && (
                      <button
                        type="button"
                        className="text-action-btn"
                        onClick={() => setWatchedIds([])}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="container">
              {/* FEATURED SPOTLIGHT CARD */}
              {featuredEpisode && (
                <div className="featured-podcast-card">
                  <div className="featured-left">
                    <div className="featured-meta">
                      <span className="featured-label">Featured Episode</span>
                      <span className="meta-dot">•</span>
                      <span>{featuredEpisode.show}</span>
                      <span className="meta-dot">•</span>
                      <span>{featuredEpisode.duration}</span>
                    </div>

                    <h2>{featuredEpisode.title}</h2>
                    <p className="featured-guest">
                      {featuredEpisode.guest}
                      {featuredEpisode.role ? ` — ${featuredEpisode.role}` : ""}
                    </p>
                    <p className="featured-summary">{featuredEpisode.summary}</p>

                    {featuredEpisode.takeaways.length > 0 && (
                      <ul className="featured-takeaways">
                        {featuredEpisode.takeaways.map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    )}

                    <div className="featured-actions">
                      <button
                        type="button"
                        className="primary-watch-btn"
                        onClick={() => setModalEpisode(featuredEpisode)}
                      >
                        <PlayIcon /> Watch Here
                      </button>
                      <a
                        href={featuredEpisode.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="secondary-outline-btn"
                      >
                        Open Link
                      </a>
                      <button
                        type="button"
                        className={`secondary-outline-btn ${
                          savedIds.includes(featuredEpisode.id) ? "active" : ""
                        }`}
                        onClick={() => toggleSaved(featuredEpisode.id)}
                      >
                        <BookmarkIcon filled={savedIds.includes(featuredEpisode.id)} />
                        {savedIds.includes(featuredEpisode.id) ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>

                  {/* COVER ART / THUMBNAIL PANEL */}
                  <div className={`featured-artwork tone-${featuredEpisode.accentTone}`}>
                    {featuredEpisode.thumbnailUrl ? (
                      <img
                        src={featuredEpisode.thumbnailUrl}
                        alt={featuredEpisode.title}
                        className="artwork-thumbnail"
                      />
                    ) : (
                      <>
                        <div className="artwork-top">
                          <span>{featuredEpisode.topic}</span>
                          <span>{featuredEpisode.language}</span>
                        </div>
                        <div className="artwork-center">
                          <span className="artwork-monogram">
                            {featuredEpisode.monogram}
                          </span>
                          <div className="soundwave" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                          </div>
                        </div>
                        <div className="artwork-bottom">{featuredEpisode.show}</div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* UNIFIED TOOLBAR */}
              <div className="podcast-toolbar">
                <div className="toolbar-top-row">
                  <div className="search-wrapper">
                    <input
                      type="text"
                      aria-label="Search episodes by founder, show, or topic"
                      placeholder="Search by founder, show, or topic..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                      <button
                        type="button"
                        className="clear-search-btn"
                        onClick={() => setSearch("")}
                        aria-label="Clear search"
                      >
                        ×
                      </button>
                    )}
                  </div>

                  <div className="toolbar-actions">
                    <button
                      type="button"
                      className={`toolbar-filter-btn ${
                        filterMode === "saved" ? "active" : ""
                      }`}
                      onClick={() =>
                        setFilterMode((m) => (m === "saved" ? "all" : "saved"))
                      }
                    >
                      <BookmarkIcon filled={filterMode === "saved"} />
                      Watchlist ({savedIds.length})
                    </button>
                    <button
                      type="button"
                      className={`toolbar-filter-btn ${
                        filterMode === "unwatched" ? "active" : ""
                      }`}
                      onClick={() =>
                        setFilterMode((m) => (m === "unwatched" ? "all" : "unwatched"))
                      }
                    >
                      Unwatched
                    </button>
                    <button
                      type="button"
                      className="add-ep-trigger"
                      onClick={() => {
                        setUrlError("");
                        setShowAddForm((prev) => !prev);
                      }}
                    >
                      {showAddForm ? "Close" : "+ Add Episode"}
                    </button>
                  </div>
                </div>

                {/* TOPIC PILLS */}
                <div className="category-filters">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`category-pill ${selectedTopic === topic ? "active" : ""}`}
                      onClick={() => setSelectedTopic(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {/* ADD EPISODE FORM */}
              {showAddForm && (
                <form className="add-episode-form" onSubmit={handleAddEpisode}>
                  <div className="form-header-row">
                    <h3>Add Custom Podcast Episode</h3>
                    <button
                      type="button"
                      className="text-action-btn"
                      onClick={() => setShowAddForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="add-episode-grid">
                    <input
                      type="text"
                      aria-label="Episode Title"
                      placeholder="Episode Title *"
                      value={newEp.title}
                      onChange={(e) => setNewEp({ ...newEp, title: e.target.value })}
                      required
                    />
                    <input
                      type="url"
                      aria-label="YouTube or Podcast URL"
                      placeholder="YouTube or Podcast URL *"
                      value={newEp.watchUrl}
                      onChange={(e) => setNewEp({ ...newEp, watchUrl: e.target.value })}
                      required
                    />
                    <input
                      type="text"
                      aria-label="Guest Name"
                      placeholder="Guest Name (e.g. Kunal Shah)"
                      value={newEp.guest}
                      onChange={(e) => setNewEp({ ...newEp, guest: e.target.value })}
                    />
                    <input
                      type="text"
                      aria-label="Show Name"
                      placeholder="Show Name (e.g. Figuring Out)"
                      value={newEp.show}
                      onChange={(e) => setNewEp({ ...newEp, show: e.target.value })}
                    />
                    <select
                      aria-label="Topic"
                      value={newEp.topic}
                      onChange={(e) => setNewEp({ ...newEp, topic: e.target.value })}
                    >
                      {TOPICS.filter((t) => t !== "All").map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      aria-label="Duration"
                      placeholder="Duration (e.g. 52m)"
                      value={newEp.duration}
                      onChange={(e) => setNewEp({ ...newEp, duration: e.target.value })}
                    />
                  </div>

                  {previewYouTubeId && (
                    <div className="yt-preview-banner">
                      <img
                        src={getYouTubeThumbnail(previewYouTubeId)}
                        alt="Detected YouTube thumbnail preview"
                        className="yt-preview-thumb"
                      />
                      <div className="yt-preview-info">
                        <strong>YouTube Video Detected</strong>
                        <span>Thumbnail &amp; in-page player enabled automatically.</span>
                      </div>
                    </div>
                  )}

                  {urlError && <p role="alert">{urlError}</p>}
                  <textarea
                    rows="2"
                    aria-label="Brief description or key takeaway"
                    placeholder="Brief description or key takeaway..."
                    value={newEp.summary}
                    onChange={(e) => setNewEp({ ...newEp, summary: e.target.value })}
                  />
                  <button type="submit" className="primary-watch-btn">
                    Save Episode
                  </button>
                </form>
              )}

              {/* EPISODES GRID */}
              <div className="podcasts-grid">
                {filteredEpisodes.length > 0 ? (
                  filteredEpisodes.map((ep) => {
                    const isSaved = savedIds.includes(ep.id);
                    const isWatched = watchedIds.includes(ep.id);
                    const hasNote = Boolean(notes[ep.id]?.trim());
                    const noteOpen = openNoteId === ep.id;
                    const takeawaysOpen = expandedTakeawaysId === ep.id;

                    return (
                      <article
                        key={ep.id}
                        className={`podcast-card ${isWatched ? "is-watched" : ""}`}
                      >
                        <div className="podcast-card-header">
                          <div className={`show-monogram tone-${ep.accentTone || "amber"}`}>
                            {ep.monogram || "SV"}
                          </div>

                          <div className="podcast-header-meta">
                            <span className="podcast-show-name">{ep.show}</span>
                            <div className="podcast-sub-meta">
                              <span>{ep.topic}</span>
                              <span>•</span>
                              <span>{ep.duration}</span>
                            </div>
                          </div>

                          <div className="card-actions">
                            <button
                              type="button"
                              className={`icon-pill-btn ${isWatched ? "watched" : ""}`}
                              onClick={() => toggleWatched(ep.id)}
                              aria-label={isWatched ? "Mark as unwatched" : "Mark as watched"}
                              aria-pressed={isWatched}
                            >
                              <CheckIcon />
                            </button>
                            <button
                              type="button"
                              className={`icon-pill-btn ${isSaved ? "saved" : ""}`}
                              onClick={() => toggleSaved(ep.id)}
                              aria-label={isSaved ? "Remove from watchlist" : "Save to watchlist"}
                              aria-pressed={isSaved}
                            >
                              <BookmarkIcon filled={isSaved} />
                            </button>
                            {ep.isCustom && (
                              <button
                                type="button"
                                className="icon-pill-btn"
                                onClick={() => removeCustomEpisode(ep.id)}
                                aria-label="Delete custom episode"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        </div>

                        {ep.thumbnailUrl && (
                          <div className="card-thumbnail-wrap">
                            <img
                              src={ep.thumbnailUrl}
                              alt={ep.title}
                              className="card-thumbnail"
                              loading="lazy"
                            />
                          </div>
                        )}

                        <h2 className="podcast-title">
                          <button
                            type="button"
                            className="title-preview-btn"
                            onClick={() => setFeaturedId(ep.id)}
                          >
                            {ep.title}
                          </button>
                        </h2>
                        <p className="podcast-guest">
                          {ep.guest}
                          {ep.role ? ` · ${ep.role}` : ""}
                        </p>
                        <p className="podcast-summary">{ep.summary}</p>

                        {/* EXPANDABLE KEY TAKEAWAYS */}
                        {ep.takeaways.length > 0 && (
                          <div className="takeaways-accordion">
                            <button
                              type="button"
                              className="accordion-trigger"
                              aria-expanded={takeawaysOpen}
                              onClick={() =>
                                setExpandedTakeawaysId((cur) =>
                                  cur === ep.id ? null : ep.id
                                )
                              }
                            >
                              <span>Key Takeaways ({ep.takeaways.length})</span>
                              <span>{takeawaysOpen ? "−" : "+"}</span>
                            </button>
                            {takeawaysOpen && (
                              <ul className="accordion-list">
                                {ep.takeaways.map((tip, idx) => (
                                  <li key={idx}>{tip}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}

                        {noteOpen && (
                          <div className="podcast-note-box">
                            <textarea
                              rows="3"
                              aria-label={`Study notes for ${ep.title}`}
                              placeholder="Write your notes here (auto-saved)..."
                              value={notes[ep.id] || ""}
                              onChange={(e) => handleNoteChange(ep.id, e.target.value)}
                            />
                          </div>
                        )}

                        <div className="podcast-card-footer">
                          <button
                            type="button"
                            className={`note-btn ${hasNote ? "has-note" : ""}`}
                            onClick={() =>
                              setOpenNoteId((cur) => (cur === ep.id ? null : ep.id))
                            }
                          >
                            <NoteIcon />
                            {noteOpen ? "Close Note" : hasNote ? "Edit Note" : "Notes"}
                          </button>

                          <div className="card-footer-links">
                            <button
                              type="button"
                              className="watch-link-btn"
                              onClick={() => setModalEpisode(ep)}
                            >
                              <PlayIcon /> Watch Here
                            </button>
                            <a
                              href={ep.watchUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="note-btn"
                            >
                              Link
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="empty-state">
                    <p>No episodes match your current filters.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setSelectedTopic("All");
                        setFilterMode("all");
                      }}
                    >
                      Reset all filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* VIDEO PREVIEW & STUDY NOTES MODAL */}
        {modalEpisode && (
          <div
            className="podcast-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="podcast-modal-title"
            onClick={() => setModalEpisode(null)}
          >
            <div
              className="podcast-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="podcast-modal-header">
                <div>
                  <span className="featured-label">{modalEpisode.show}</span>
                  <h2 id="podcast-modal-title">{modalEpisode.title}</h2>
                </div>
                <button
                  type="button"
                  className="icon-pill-btn"
                  onClick={() => setModalEpisode(null)}
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>

              {modalYtId ? (
                <div className="podcast-video-frame-wrap">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${modalYtId}`}
                    title={modalEpisode.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="podcast-modal-fallback">
                  <p>
                    This episode uses a search or external link rather than a direct YouTube video ID.
                  </p>
                  <a
                    href={modalEpisode.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-watch-btn"
                  >
                    <PlayIcon /> Open Episode in New Tab
                  </a>
                </div>
              )}

              <div className="podcast-modal-notes">
                <label htmlFor="modal-episode-notes">Quick Study Notes (auto-saved)</label>
                <textarea
                  id="modal-episode-notes"
                  rows="3"
                  placeholder="Jot down frameworks, metrics, or founder insights while watching..."
                  value={notes[modalEpisode.id] || ""}
                  onChange={(e) => handleNoteChange(modalEpisode.id, e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Podcasts;