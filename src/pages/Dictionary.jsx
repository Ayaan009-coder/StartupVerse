import { useState, useMemo, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./dictionary.css";
import { useDictionary } from "../context/DictionaryContext";

const CATEGORIES = ["All", "Metrics & Finance", "Business Models", "Funding", "Product & Tech", "Strategy"];

const DICTIONARY_DATA = [
  {
    term: "MVP",
    fullForm: "Minimum Viable Product",
    category: "Product & Tech",
    meaning: "A basic version of a product launched with core features to test an idea with real users quickly.",
    example: "Dropbox started with a simple 3-minute demo video showing how file syncing worked."
  },
  {
    term: "B2B",
    fullForm: "Business to Business",
    category: "Business Models",
    meaning: "A business model where one company sells products or services to another company.",
    example: "Slack, Salesforce, and AWS are classic B2B companies."
  },
  {
    term: "B2C",
    fullForm: "Business to Consumer",
    category: "Business Models",
    meaning: "A business model where a company sells products or services directly to individual consumers.",
    example: "Netflix, Spotify, and Nike."
  },
  {
    term: "D2C",
    fullForm: "Direct to Consumer",
    category: "Business Models",
    meaning: "A brand manufactures and ships directly to end customers without traditional retail middlemen.",
    example: "Warby Parker, Dollar Shave Club, and Glossier."
  },
  {
    term: "CAC",
    fullForm: "Customer Acquisition Cost",
    category: "Metrics & Finance",
    meaning: "The total marketing and sales cost spent to acquire one new paying customer.",
    formula: "CAC = Total Sales & Marketing Spend / Number of Customers Acquired"
  },
  {
    term: "LTV",
    fullForm: "Lifetime Value (CLV)",
    category: "Metrics & Finance",
    meaning: "The total gross profit or revenue a business expects to earn from a customer over their relationship.",
    formula: "Healthy SaaS benchmarks aim for LTV:CAC ratio >= 3:1"
  },
  {
    term: "PMF",
    fullForm: "Product-Market Fit",
    category: "Strategy",
    meaning: "When a product successfully solves a real, painful problem and customers pull the product from you.",
    example: "Coined by Marc Andreessen: 'The customers are buying the product as fast as you can make it.'"
  },
  {
    term: "ARR",
    fullForm: "Annual Recurring Revenue",
    category: "Metrics & Finance",
    meaning: "The normalized annual value of recurring subscription revenue.",
    formula: "ARR = MRR × 12"
  },
  {
    term: "MRR",
    fullForm: "Monthly Recurring Revenue",
    category: "Metrics & Finance",
    meaning: "The predictable revenue a subscription-based business earns every month.",
    formula: "MRR = Total active subscribers × Average Monthly Revenue per User (ARPU)"
  },
  {
    term: "Burn Rate",
    fullForm: "Cash Burn Rate",
    category: "Metrics & Finance",
    meaning: "The net amount of negative cash flow a startup spends each month.",
    example: "If you spend $50k/month and make $20k, your net burn is $30k/month."
  },
  {
    term: "Runway",
    fullForm: "Startup Cash Runway",
    category: "Metrics & Finance",
    meaning: "The number of months a startup can operate before running completely out of cash.",
    formula: "Runway (months) = Cash in Bank / Monthly Net Burn Rate"
  },
  {
    term: "Unicorn",
    fullForm: "Startup Valued at $1 Billion+",
    category: "Funding",
    meaning: "A privately held startup company valued at $1 billion or more.",
    example: "Term coined by venture capitalist Aileen Lee in 2013."
  },
  {
    term: "Decacorn",
    fullForm: "Startup Valued at $10 Billion+",
    category: "Funding",
    meaning: "A private company valued at over $10 billion (e.g., Stripe, Canva, ByteDance).",
    example: "Over 50+ startups have crossed decacorn status globally."
  },
  {
    term: "Pivot",
    fullForm: "Business Model Change",
    category: "Strategy",
    meaning: "Shifting the core business strategy, customer segment, or product based on feedback.",
    example: "Instagram began as 'Burbn', a check-in app, before pivoting solely to photos."
  },
  {
    term: "USP",
    fullForm: "Unique Selling Proposition",
    category: "Strategy",
    meaning: "The single defining benefit that makes your product distinctly superior to competitors.",
    example: "FedEx: 'When it absolutely, positively has to be there overnight.'"
  },
  {
    term: "KPI",
    fullForm: "Key Performance Indicator",
    category: "Strategy",
    meaning: "A quantifiable metric used to evaluate success in reaching critical operational targets.",
    example: "Active Users (DAU/MAU), Churn, or Conversion Rate."
  },
  {
    term: "SaaS",
    fullForm: "Software as a Service",
    category: "Business Models",
    meaning: "Software licensed on a subscription basis and hosted centrally in the cloud.",
    example: "Google Workspace, Figma, Notion."
  },
  {
    term: "API",
    fullForm: "Application Programming Interface",
    category: "Product & Tech",
    meaning: "A set of protocols that allows different software tools to communicate and share data.",
    example: "Stripe API allows apps to accept payments without building banking integrations."
  },
  {
    term: "Seed Funding",
    fullForm: "Early-Stage Funding",
    category: "Funding",
    meaning: "The initial official capital raised to prove a concept, validate PMF, or build a team.",
    example: "Typically ranges between $500k to $3M depending on geography."
  },
  {
    term: "Bootstrapping",
    fullForm: "Self-Funded Startup",
    category: "Funding",
    meaning: "Building and growing a business purely on founder capital and customer revenues without VC funding.",
    example: "Mailchimp, Basecamp, and GitHub (in its earliest years) bootstrapped."
  },
  {
    term: "Angel Investor",
    fullForm: "Individual Startup Investor",
    category: "Funding",
    meaning: "A high-net-worth individual who invests personal funds into early-stage ventures in exchange for equity.",
    example: "Often former founders or operators who offer mentorship along with capital."
  },
  {
    term: "Venture Capital",
    fullForm: "VC Investment",
    category: "Funding",
    meaning: "Institutional pooled funds that invest large sums into high-risk, high-growth potential companies.",
    example: "Sequoia Capital, Andreessen Horowitz (a16z), Y Combinator."
  },
  {
    term: "Valuation",
    fullForm: "Business Valuation",
    category: "Funding",
    meaning: "The estimated monetary worth of a company, split into Pre-money and Post-money.",
    formula: "Post-Money Valuation = Pre-Money Valuation + New Investment Capital"
  },
  {
    term: "Equity",
    fullForm: "Ownership in a Company",
    category: "Funding",
    meaning: "Ownership shares in a company representing a financial claim on its assets and future profits.",
    example: "Founders typically dilute equity across funding rounds."
  },
  {
    term: "Churn Rate",
    fullForm: "Customer Churn Rate",
    category: "Metrics & Finance",
    meaning: "The percentage of subscribers or customers who cancel or do not renew in a given time period.",
    formula: "Churn Rate (%) = (Customers Lost / Total Customers at Start) × 100"
  },
  {
    term: "IPO",
    fullForm: "Initial Public Offering",
    category: "Funding",
    meaning: "The transition of a private company into a publicly traded corporation by offering shares on a stock exchange.",
    example: "Airbnb's IPO in 2020 raised over $3.5B."
  }
];

// NEW: Helper to shuffle quiz items/options
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// NEW: Build 5 multiple-choice questions from dictionary data
function buildQuizQuestions(pool, count = 5) {
  const selected = shuffleArray(pool).slice(0, Math.min(count, pool.length));
  return selected.map((target) => {
    const sameCategory = DICTIONARY_DATA.filter(
      (d) => d.term !== target.term && d.category === target.category
    );
    const otherTerms = DICTIONARY_DATA.filter(
      (d) => d.term !== target.term && d.category !== target.category
    );
    const distractors = [...shuffleArray(sameCategory), ...shuffleArray(otherTerms)]
      .slice(0, 3)
      .map((d) => d.term);

    return {
      item: target,
      options: shuffleArray([target.term, ...distractors])
    };
  });
}

function Dictionary() {
  const [search, setSearch] = useState("");
  const { favorites, toggleFavorite } = useDictionary();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLetter, setSelectedLetter] = useState("ALL");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [copiedTerm, setCopiedTerm] = useState(null);

  // NEW (Feature 4): Learned terms state persisted in localStorage
  const [learnedTerms, setLearnedTerms] = useState(() => {
    try {
      const saved = localStorage.getItem("startupverse_learned_terms");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [hideLearned, setHideLearned] = useState(false);

  // NEW (Feature 2): Quiz mode state
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem("startupverse_quiz_best")) || 0;
    } catch {
      return 0;
    }
  });

  // NEW (Feature 4): Save learned terms whenever updated
  useEffect(() => {
    try {
      localStorage.setItem("startupverse_learned_terms", JSON.stringify(learnedTerms));
    } catch {
      // ignore storage errors
    }
  }, [learnedTerms]);

  // NEW (Feature 4): Toggle learned status for a term
  const toggleLearned = (term) => {
    setLearnedTerms((prev) =>
      prev.includes(term) ? prev.filter((t) => t !== term) : [...prev, term]
    );
  };

  // NEW (Feature 4): Progress stats
  const learnedCount = useMemo(
    () => DICTIONARY_DATA.filter((item) => learnedTerms.includes(item.term)).length,
    [learnedTerms]
  );
  const learnedPercent = Math.round((learnedCount / DICTIONARY_DATA.length) * 100);

  // NEW (Feature 2): Start or restart quiz
  const startQuiz = (onlyUnlearned = false) => {
    const unlearnedPool = DICTIONARY_DATA.filter((d) => !learnedTerms.includes(d.term));
    const pool = onlyUnlearned && unlearnedPool.length >= 4 ? unlearnedPool : DICTIONARY_DATA;
    setQuizQuestions(buildQuizQuestions(pool, 5));
    setCurrentQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizOpen(true);
  };

  const handleSelectOption = (option) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const currentItem = quizQuestions[currentQIndex].item;
    if (option === currentItem.term) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < quizQuestions.length) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      if (quizScore > bestScore) {
        setBestScore(quizScore);
        try {
          localStorage.setItem("startupverse_quiz_best", String(quizScore));
        } catch {
          // ignore storage errors
        }
      }
    }
  };

  const handleCopy = (item) => {
    const text = `${item.term} (${item.fullForm})\n${item.meaning}${
      item.formula ? `\nFormula: ${item.formula}` : ""
    }${item.example ? `\nExample: ${item.example}` : ""}`;
    navigator.clipboard.writeText(text);
    setCopiedTerm(item.term);
    setTimeout(() => setCopiedTerm(null), 1800);
  };

  const alphabet = useMemo(() => {
    const letters = new Set(
      DICTIONARY_DATA.map((item) => item.term[0].toUpperCase())
    );
    return ["ALL", ...Array.from(letters).sort()];
  }, []);

  const filteredTerms = useMemo(() => {
    const query = search.trim().toLowerCase();
    return DICTIONARY_DATA.filter((item) => {
      if (showFavoritesOnly && !favorites.includes(item.term)) {
        return false;
      }
      // NEW (Feature 4): Hide learned terms if toggled on
      if (hideLearned && learnedTerms.includes(item.term)) {
        return false;
      }
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (
        selectedLetter !== "ALL" &&
        item.term[0].toUpperCase() !== selectedLetter
      ) {
        return false;
      }
      if (!query) return true;
      return (
        item.term.toLowerCase().includes(query) ||
        item.fullForm.toLowerCase().includes(query) ||
        item.meaning.toLowerCase().includes(query) ||
        (item.example && item.example.toLowerCase().includes(query)) ||
        (item.formula && item.formula.toLowerCase().includes(query))
      );
    });
  }, [search, selectedCategory, selectedLetter, showFavoritesOnly, hideLearned, favorites, learnedTerms]);

  const handleRandomTerm = () => {
    const random =
      DICTIONARY_DATA[Math.floor(Math.random() * DICTIONARY_DATA.length)];
    setQuizOpen(false);
    setSearch(random.term);
    setSelectedCategory("All");
    setSelectedLetter("ALL");
    setShowFavoritesOnly(false);
    setHideLearned(false);
  };

  const resetAllFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedLetter("ALL");
    setShowFavoritesOnly(false);
    setHideLearned(false);
  };

  const currentQuestion = quizQuestions[currentQIndex];

  return (
    <>
      <Navbar />
      <main>
        <div className="dictionary-page">
          {/* HERO */}
          <section className="hero">
            <div className="container">
              <p className="eyebrow">FOUNDER'S KNOWLEDGE BASE</p>
              <h1>
                Startup <em>Dictionary</em>
              </h1>
              <p className="lead">
                Master venture capital, business models, and startup metrics in plain English.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="random-btn"
                  onClick={handleRandomTerm}
                >
                  🎲 Learn a Random Term
                </button>
                <button
                  type="button"
                  className={`fav-toggle-btn ${showFavoritesOnly ? "active" : ""}`}
                  onClick={() => {
                    setQuizOpen(false);
                    setShowFavoritesOnly(!showFavoritesOnly);
                  }}
                >
                  ⭐ Saved Terms ({favorites.length})
                </button>
                {/* NEW (Feature 2): Quiz Mode Toggle Button */}
                <button
                  type="button"
                  className={`quiz-toggle-btn ${quizOpen ? "active" : ""}`}
                  onClick={() => (quizOpen ? setQuizOpen(false) : startQuiz(false))}
                >
                  {quizOpen ? "← Back to Dictionary" : "🎯 Quick Quiz"}
                </button>
              </div>
            </div>
          </section>

          {/* NEW (Feature 2): QUIZ MODE PANEL */}
          {quizOpen ? (
            <section className="quiz-section">
              <div className="container">
                <div className="quiz-card">
                  {!quizFinished && currentQuestion ? (
                    <>
                      <div className="quiz-header">
                        <span className="quiz-progress">
                          Question {currentQIndex + 1} of {quizQuestions.length}
                        </span>
                        <div className="quiz-scores">
                          <span>Score: <strong>{quizScore}</strong></span>
                          <span>Best: <strong>{bestScore}/{quizQuestions.length}</strong></span>
                        </div>
                      </div>

                      <span className="card-badge">{currentQuestion.item.category}</span>
                      <h2 className="quiz-prompt">Which startup term matches this meaning?</h2>
                      <p className="quiz-meaning">{currentQuestion.item.meaning}</p>

                      <div className="quiz-options">
                        {currentQuestion.options.map((option) => {
                          const isSelected = selectedOption === option;
                          const isCorrect = option === currentQuestion.item.term;
                          let optionClass = "quiz-option-btn";
                          if (selectedOption !== null) {
                            if (isCorrect) optionClass += " correct";
                            else if (isSelected) optionClass += " wrong";
                          }
                          return (
                            <button
                              key={option}
                              type="button"
                              className={optionClass}
                              onClick={() => handleSelectOption(option)}
                              disabled={selectedOption !== null}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      {selectedOption !== null && (
                        <div className="quiz-feedback">
                          <p className="quiz-feedback-title">
                            {selectedOption === currentQuestion.item.term
                              ? "✓ Correct!"
                              : `✕ Answer: ${currentQuestion.item.term}`}{" "}
                            <span>({currentQuestion.item.fullForm})</span>
                          </p>
                          {(currentQuestion.item.formula || currentQuestion.item.example) && (
                            <p className="quiz-feedback-detail">
                              {currentQuestion.item.formula || currentQuestion.item.example}
                            </p>
                          )}
                          <div className="quiz-feedback-actions">
                            <button
                              type="button"
                              className={`learned-btn ${
                                learnedTerms.includes(currentQuestion.item.term) ? "learned" : ""
                              }`}
                              onClick={() => toggleLearned(currentQuestion.item.term)}
                            >
                              {learnedTerms.includes(currentQuestion.item.term)
                                ? "✓ Mastered"
                                : "○ Mark as Learned"}
                            </button>
                            <button
                              type="button"
                              className="quiz-next-btn"
                              onClick={handleNextQuestion}
                            >
                              {currentQIndex + 1 < quizQuestions.length
                                ? "Next Question →"
                                : "See Results →"}
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="quiz-summary">
                      <span className="card-badge">Quiz Complete</span>
                      <h2>
                        You scored {quizScore} / {quizQuestions.length}
                      </h2>
                      <p className="lead">
                        {quizScore === quizQuestions.length
                          ? "Perfect score! You're fluent in startup jargon."
                          : quizScore >= 3
                          ? "Solid grasp! Review a few more terms to hit 100%."
                          : "Great warm-up! Browse the cards and try again."}
                      </p>
                      <p className="quiz-best-note">
                        Personal Best: <strong>{bestScore} / {quizQuestions.length}</strong>
                      </p>
                      <div className="quiz-summary-actions">
                        <button
                          type="button"
                          className="quiz-next-btn"
                          onClick={() => startQuiz(false)}
                        >
                          🔄 Play Again (All)
                        </button>
                        {DICTIONARY_DATA.length - learnedCount >= 4 && (
                          <button
                            type="button"
                            className="fav-toggle-btn"
                            onClick={() => startQuiz(true)}
                          >
                            🎯 Quiz Unlearned Terms
                          </button>
                        )}
                        <button
                          type="button"
                          className="random-btn"
                          onClick={() => setQuizOpen(false)}
                        >
                          Back to Dictionary
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          ) : (
            /* CONTROLS & CONTENT */
            <section>
              <div className="container">
                {/* NEW (Feature 4): LEARNED PROGRESS BAR */}
                <div className="mastery-bar-card">
                  <div className="mastery-bar-top">
                    <span>
                      Mastered: <strong>{learnedCount}</strong> / {DICTIONARY_DATA.length} terms (
                      {learnedPercent}%)
                    </span>
                    <div className="mastery-controls">
                      <button
                        type="button"
                        className={`hide-learned-btn ${hideLearned ? "active" : ""}`}
                        onClick={() => setHideLearned(!hideLearned)}
                      >
                        {hideLearned ? "👁 Show Learned" : "🙈 Hide Learned"}
                      </button>
                      {learnedCount > 0 && (
                        <button
                          type="button"
                          className="reset-filters-link"
                          onClick={() => setLearnedTerms([])}
                        >
                          Reset progress
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mastery-track">
                    <div
                      className="mastery-fill"
                      style={{ width: `${learnedPercent}%` }}
                    />
                  </div>
                </div>

                {/* SEARCH INPUT BAR */}
                <div className="search-wrapper">
                  <input
                    id="searchInput"
                    type="text"
                    placeholder="Search by term, acronym, definition, or formula..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button
                      className="clear-search-btn"
                      onClick={() => setSearch("")}
                      title="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* CATEGORY FILTER PILLS */}
                <div className="category-filters">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`category-pill ${selectedCategory === cat ? "active" : ""}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* A-Z ALPHABET BAR */}
                <div className="alphabet-bar">
                  {alphabet.map((letter) => (
                    <button
                      key={letter}
                      type="button"
                      className={`alphabet-btn ${selectedLetter === letter ? "active" : ""}`}
                      onClick={() => setSelectedLetter(letter)}
                    >
                      {letter}
                    </button>
                  ))}
                </div>

                {/* RESULT STATS */}
                <div className="result-stats">
                  <span>
                    Showing <strong>{filteredTerms.length}</strong> of{" "}
                    {DICTIONARY_DATA.length} terms
                  </span>
                  {(search ||
                    selectedCategory !== "All" ||
                    selectedLetter !== "ALL" ||
                    showFavoritesOnly ||
                    hideLearned) && (
                    <button className="reset-filters-link" onClick={resetAllFilters}>
                      Reset all filters
                    </button>
                  )}
                </div>

                {/* CARDS GRID */}
                <div className="dictionary-grid">
                  {filteredTerms.length > 0 ? (
                    filteredTerms.map((item) => {
                      const isFav = favorites.includes(item.term);
                      const isCopied = copiedTerm === item.term;
                      const isLearned = learnedTerms.includes(item.term);

                      return (
                        <div
                          className={`dictionary-card ${isLearned ? "is-learned" : ""}`}
                          key={item.term}
                        >
                          <div className="card-header">
                            <div className="card-title-group">
                              <h2>{item.term}</h2>
                              {item.category && (
                                <span className="card-badge">{item.category}</span>
                              )}
                            </div>
                            <div className="card-actions">
                              {/* NEW (Feature 4): Mark as Learned Button */}
                              <button
                                type="button"
                                className={`action-icon-btn ${isLearned ? "learned" : ""}`}
                                onClick={() => toggleLearned(item.term)}
                                title={isLearned ? "Unmark as learned" : "Mark as learned"}
                              >
                                {isLearned ? "✓" : "○"}
                              </button>
                              <button
                                type="button"
                                className={`action-icon-btn ${isFav ? "favorited" : ""}`}
                                onClick={() => toggleFavorite(item.term)}
                                title={isFav ? "Remove from saved" : "Save term"}
                              >
                                {isFav ? "★" : "☆"}
                              </button>
                              <button
                                type="button"
                                className="action-icon-btn"
                                onClick={() => handleCopy(item)}
                                title="Copy definition"
                              >
                                {isCopied ? "✓" : "📋"}
                              </button>
                            </div>
                          </div>
                          <h3>{item.fullForm}</h3>
                          <p className="card-meaning">{item.meaning}</p>
                          {item.formula && (
                            <div className="card-formula">
                              <strong>Formula / Rule:</strong> {item.formula}
                            </div>
                          )}
                          {item.example && (
                            <div className="card-example">
                              <strong>Example:</strong> {item.example}
                            </div>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="empty-state">
                      <p>No matching terms found.</p>
                      <button onClick={resetAllFilters}>
                        Clear search & filters
                      </button>
                    </div>
                  )}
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

export default Dictionary;