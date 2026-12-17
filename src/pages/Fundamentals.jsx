import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Fundamentals() {
  // =========================
  // CAC / LTV CALCULATOR
  // =========================

  const [adSpend, setAdSpend] = useState(50000);
  const [newCustomers, setNewCustomers] = useState(100);
  const [aov, setAov] = useState(450);
  const [ordersPerYear, setOrdersPerYear] = useState(8);
  const [margin, setMargin] = useState(25);

  const cac =
    newCustomers > 0
      ? adSpend / newCustomers
      : 0;

  const ltv =
    aov *
    ordersPerYear *
    2 *
    (margin / 100);

  const ratio =
    cac > 0
      ? ltv / cac
      : 0;

  let badgeText = "Healthy Ratio (3x - 5x)";
  let badgeClass = "healthy";
  let advice =
    "Shaandar! Har ₹1 marketing spend par ₹3-₹5 ka return mil raha hai. Growth capital invest karne ka bilkul sahi samay hai.";

  if (ratio < 1) {
    badgeText = "Dangerous Ratio";
    badgeClass = "danger";

    advice =
      "Warning! CAC tumhare LTV se zyada hai. Customer acquire karne mein jitna kharcha ho raha hai, usse zyada value generate nahi ho rahi.";
  } else if (ratio < 3) {
    badgeText = "Needs Improvement";
    badgeClass = "warning";

    advice =
      "Ratio positive hai, lekin 3x benchmark se neeche hai. CAC reduce karo ya customer LTV improve karne par focus karo.";
  } else if (ratio > 5) {
    badgeText = "Excellent Ratio";
    badgeClass = "excellent";

    advice =
      "Excellent! LTV:CAC ratio kaafi strong hai. Growth ko carefully scale karne ke liye economics favourable hain.";
  }


  // =========================
  // MOMENT MARKETING
  // =========================

  const [scenario, setScenario] = useState("ipl");

  const notifications = {
    ipl: {
      icon: "Z",
      app: "Zomato",
      iconClass: "zomato",
      time: "8:45 PM • 19th Over",
      title: "Match fas chuka hai! 🏏",
      body:
        "Nails chabane se pet nahi bharega. Chole Bhature order kar lo, tension automatic kam ho jayegi! Flat ₹120 OFF."
    },

    rain: {
      icon: "Z",
      app: "Zomato",
      iconClass: "zomato",
      time: "6:20 PM • Baarish",
      title: "Baarish ho rahi hai! 🌧️",
      body:
        "Bahar jaane ka risk mat lo. Garma-garam pakode aur chai order karo. Baarish ka perfect combo ready hai!"
    },

    midnight: {
      icon: "B",
      app: "Blinkit",
      iconClass: "blinkit",
      time: "1:30 AM • Late Night",
      title: "Neend nahi aa rahi? 🍕",
      body:
        "Midnight cravings ko ignore mat karo. Snacks, drinks aur essentials kuch hi minutes mein doorstep par."
    },

    diwali: {
      icon: "Z",
      app: "Zomato",
      iconClass: "zomato",
      time: "7:15 PM • Festive",
      title: "Festival mein mithaas kam hai? ✨",
      body:
        "Diwali celebration incomplete hai bina sweets ke. Apni favourite mithai abhi order karo!"
    }
  };


  const activeNotification = notifications[scenario];

  // Custom notification composer + local demo history
  const [customApp, setCustomApp] = useState("Zomato");
  const [customTitle, setCustomTitle] = useState("A special offer is waiting!");
  const [customBody, setCustomBody] = useState("Open the app and explore today's offers.");
  const [sentNotifications, setSentNotifications] = useState([]);
  const [notificationStatus, setNotificationStatus] = useState("");

  const formatINR = (value) =>
    `₹${Math.round(Number(value) || 0).toLocaleString("en-IN")}`;

  const resetCalculator = () => {
    setAdSpend(50000);
    setNewCustomers(100);
    setAov(450);
    setOrdersPerYear(8);
    setMargin(25);
  };

  const loadCalculatorPreset = (preset) => {
    if (preset === "starter") {
      setAdSpend(20000);
      setNewCustomers(80);
      setAov(350);
      setOrdersPerYear(5);
      setMargin(20);
    } else if (preset === "growth") {
      setAdSpend(100000);
      setNewCustomers(500);
      setAov(600);
      setOrdersPerYear(10);
      setMargin(30);
    } else {
      resetCalculator();
    }
  };

  const sendCustomNotification = async () => {
    const title = customTitle.trim();
    const body = customBody.trim();

    if (!title || !body) {
      setNotificationStatus("Please enter both a notification title and message.");
      return;
    }

    const entry = {
      id: Date.now(),
      app: customApp,
      title,
      body,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setSentNotifications((previous) => [entry, ...previous].slice(0, 5));
    setNotificationStatus("Notification added to the demo preview.");

    // Browser notifications work on localhost or a secure HTTPS site.
    if ("Notification" in window) {
      try {
        let permission = Notification.permission;
        if (permission === "default") {
          permission = await Notification.requestPermission();
        }

        if (permission === "granted") {
          new Notification(title, {
            body,
            tag: "fundamentals-manual-notification"
          });
          setNotificationStatus("Notification sent to this browser and added to the preview.");
        } else {
          setNotificationStatus("Saved in the preview. Allow browser notifications to show a desktop notification.");
        }
      } catch {
        setNotificationStatus("Saved in the preview. Browser notification could not be displayed here.");
      }
    } else {
      setNotificationStatus("Saved in the preview. This browser does not support desktop notifications.");
    }
  };

  const clearNotificationHistory = () => {
    setSentNotifications([]);
    setNotificationStatus("Notification history cleared.");
  };



  return (
    <>
      <Navbar />

      <main
        className="container"
        style={{ paddingTop: "56px" }}
      >

        {/* =========================
            PAGE INTRO
        ========================= */}

        <span className="eyebrow">
          Marketing & Growth
        </span>

        <h1
          style={{
            fontSize: "clamp(2rem,4vw,2.8rem)",
            marginTop: "10px"
          }}
        >
          Market & Marketing Fundamentals
        </h1>

        <p
          className="lead"
          style={{
            maxWidth: "68ch",
            fontSize: "1.05rem"
          }}
        >
          Marketing sirf ads chalana nahi hai — customer psychology,
          positive unit economics (CAC vs LTV), aur Zomato & Blinkit ke
          real failures se seekhna hai.
        </p>


        {/* =========================
            4 CORE MARKETING RULES
        ========================= */}

        <div
          className="grid grid-2"
          style={{ marginTop: "40px" }}
        >

          <div className="card skill-card">
            <span className="tag green">
              Foundation
            </span>

            <h3>
              1. Product-Market Fit (PMF) First
            </h3>

            <p>
              Agar product bekaar hai, ya beneficial nahi hai toh marketing sirf ek
              <em> leaky bucket </em>
              mein paani bharna hai. Pehle 100 loyal users banao jo bole
              ki "yeh product band hua toh meri life ruk jayegi", uske
              baad hi marketing scale karo.
            </p>

            <div className="skill-meter">
              <span style={{ width: "95%" }}></span>
            </div>
          </div>


          <div className="card skill-card">
            <span className="tag">
              Economics
            </span>

            <h3>
              2. CAC vs LTV Rule (3x Benchmark)
            </h3>

            <p>
              <strong>CAC</strong> = Naya user laane ka kharcha.
              <strong> LTV</strong> = Woh user lifetime kitna profit
              dega. Sustainable startup ke liye LTV hamesha
              <strong> 3x se 5x CAC</strong> hona chahiye.
              1x se kam hua toh economics unsustainable ho sakti hai.
            </p>

            <div className="skill-meter">
              <span style={{ width: "90%" }}></span>
            </div>
          </div>


          <div className="card skill-card">
            <span className="tag red">
              Psychology
            </span>

            <h3>
              3. Moment Marketing & Relatable Tone
            </h3>

            <p>
              Generic ads koi nahi dekhta. Zomato ne sikhaya: customer
              ke current moment par target karo (IPL match thriller,
              barsaat ke pakode, late night 1 AM breakup craving).
              Corporate jargon hata ke dost ki tarah baat karo.
            </p>

            <div className="skill-meter">
              <span style={{ width: "85%" }}></span>
            </div>
          </div>


          <div className="card skill-card">
            <span className="tag blue">
              Distribution
            </span>

            <h3>
              4. Speed As Marketing USP
            </h3>

            <p>
              Blinkit ne prove kiya ki distribution aur speed hi
              powerful marketing differentiators ho sakte hain.
              10-minute delivery ne word-of-mouth generate kiya aur
              convenience ko brand identity ka part banaya, so speed is marketing.
            </p>

            <div className="skill-meter">
              <span style={{ width: "80%" }}></span>
            </div>
          </div>

        </div>


        {/* =========================
            CAC / LTV CALCULATOR
        ========================= */}

        <section className="calc-card calculator-shell" aria-labelledby="calculator-heading">
          <div className="calculator-topbar">
            <div>
              <span className="tag green">Interactive calculator</span>
              <h2 id="calculator-heading">CAC & LTV Calculator</h2>
              <p>Enter your business numbers and instantly check your customer economics.</p>
            </div>
            <div className={`result-badge ${badgeClass}`}>{badgeText}</div>
          </div>

          <div className="calculator-layout">
            <div className="calculator-controls">
              <div className="calculator-toolbar">
                <span className="calculator-label">BUSINESS INPUTS</span>
                <div className="calculator-actions">
                  <button type="button" className="calc-small-btn" onClick={() => loadCalculatorPreset("starter")}>Starter</button>
                  <button type="button" className="calc-small-btn" onClick={() => loadCalculatorPreset("growth")}>Growth</button>
                  <button type="button" className="calc-small-btn" onClick={resetCalculator}>Reset</button>
                </div>
              </div>

              <div className="calculator-input-grid">
                <div className="form-group">
                  <label htmlFor="calcAdSpend">Monthly marketing budget <span>₹</span></label>
                  <input type="number" min="0" id="calcAdSpend" className="calc-input" value={adSpend}
                    onChange={(e) => setAdSpend(Math.max(0, Number(e.target.value)))} />
                </div>
                <div className="form-group">
                  <label htmlFor="calcNewCustomers">New customers / month</label>
                  <input type="number" min="1" id="calcNewCustomers" className="calc-input" value={newCustomers}
                    onChange={(e) => setNewCustomers(Math.max(1, Number(e.target.value)))} />
                </div>
                <div className="form-group">
                  <label htmlFor="calcAOV">Average order value (AOV) <span>₹</span></label>
                  <input type="number" min="0" id="calcAOV" className="calc-input" value={aov}
                    onChange={(e) => setAov(Math.max(0, Number(e.target.value)))} />
                </div>
                <div className="form-group">
                  <label htmlFor="calcOrdersPerYear">Orders per user / year</label>
                  <input type="number" min="0" id="calcOrdersPerYear" className="calc-input" value={ordersPerYear}
                    onChange={(e) => setOrdersPerYear(Math.max(0, Number(e.target.value)))} />
                </div>
                <div className="form-group">
                  <label htmlFor="calcMargin">Profit margin <span>%</span></label>
                  <input type="number" min="0" max="100" id="calcMargin" className="calc-input" value={margin}
                    onChange={(e) => setMargin(Math.min(100, Math.max(0, Number(e.target.value))))} />
                </div>
              </div>
              <p className="calculator-note">LTV is estimated over 2 years using order value × annual order frequency × 2 × profit margin.</p>
            </div>

            <div className="calculator-display">
              <div className="display-heading">
                <span>YOUR BUSINESS SNAPSHOT</span>
                <span className="live-indicator"><i /> LIVE</span>
              </div>
              <div className="main-result">
                <span>Lifetime Value : Acquisition Cost</span>
                <strong>{ratio.toFixed(2)}<small>x</small></strong>
                <em>{badgeText}</em>
              </div>
              <div className="display-results">
                <div className="display-result-row">
                  <span><i className="result-dot yellow-dot" /> Customer Acquisition Cost (CAC)</span>
                  <strong>{formatINR(cac)}</strong>
                </div>
                <div className="display-result-row">
                  <span><i className="result-dot green-dot" /> 2-Year Customer LTV</span>
                  <strong>{formatINR(ltv)}</strong>
                </div>
                <div className="display-result-row">
                  <span><i className="result-dot blue-dot" /> Monthly marketing spend</span>
                  <strong>{formatINR(adSpend)}</strong>
                </div>
              </div>
              <div className="calculator-advice">
                <strong>Recommendation</strong>
                <p>{advice}</p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================
            STARTUP PLAYBOOKS
        ========================= */}

        <div className="orbit-divider">
          Real Startup Playbooks: Origins, Falls & Comebacks
        </div>


        <div className="section-head">

          <h2>
            Zomato, Blinkit, Swiggy, Amazon & Others
          </h2>

          <p>
            Har bade startup ki kahani mein challenges aate hain.
            Samjho in top startups ne kaise start kiya, kahan challenges
            face kiye, aur marketing & pivots se kaise adapt kiya.
          </p>

        </div>


        <div
          className="grid grid-3"
          style={{ marginBottom: "48px" }}
        >

          {/* ZOMATO */}

          <div
            className="card"
            style={{
              padding: "22px",
              borderTop:
                "3px solid var(--accent-red)"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span className="tag red">
                Food Tech
              </span>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)"
                }}
              >
                Deepinder Goyal
              </span>
            </div>

            <h3
              style={{
                margin: "4px 0 12px",
                fontSize: "1.2rem"
              }}
            >
              Zomato
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.86rem",
                lineHeight: 1.5
              }}
            >

              <div>
                <strong
                  style={{
                    color: "var(--accent-yellow)"
                  }}
                >
                  🚀 Shuruat (2008 Foodiebay):
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Bain office cafeteria ke lunch menus scan karke
                  PDF banaye. Zero ad spend — pure Google SEO se
                  food directory business build hua.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--accent-green)"
                  }}
                >
                  💡 Marketing Hack:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Witty red billboards + relatable moment push
                  notifications ne brand ko memorable banaya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "#FF7B84"
                  }}
                >
                  ⚠️ The Fall / Crisis:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Zomato Gold ke boycott aur international expansion
                  challenges ne business economics par pressure dala.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--text-primary)"
                  }}
                >
                  🏆 Comeback:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Platform-fee discipline, Hyperpure B2B network aur
                  Blinkit acquisition ke through business ne evolve kiya.
                </p>
              </div>

            </div>

          </div>


          {/* BLINKIT */}

          <div
            className="card"
            style={{
              padding: "22px",
              borderTop:
                "3px solid var(--accent-blinkit)"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span className="tag yellow">
                Quick Commerce
              </span>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)"
                }}
              >
                Albinder Dhindsa
              </span>
            </div>

            <h3
              style={{
                margin: "4px 0 12px",
                fontSize: "1.2rem"
              }}
            >
              Blinkit (Grofers)
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.86rem",
                lineHeight: 1.5
              }}
            >

              <div>
                <strong
                  style={{
                    color: "var(--accent-yellow)"
                  }}
                >
                  🚀 Shuruat (2013 Grofers):
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Local kirana shops se scheduled grocery delivery
                  model ke saath shuru hua.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--accent-green)"
                  }}
                >
                  💡 Marketing Hack:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Speed as marketing aur memorable billboard campaigns
                  ne brand ko strong identity di.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "#FF7B84"
                  }}
                >
                  ⚠️ The Fall / Crisis:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Early model mein cash pressure aur delivery economics
                  major challenges rahe.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--text-primary)"
                  }}
                >
                  🏆 Comeback:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Micro dark-store model aur rapid delivery proposition
                  ke through business model transform hua.
                </p>
              </div>

            </div>

          </div>


          {/* SWIGGY */}

          <div
            className="card"
            style={{
              padding: "22px",
              borderTop: "3px solid #FC8019"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span className="tag orange">
                Convenience
              </span>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)"
                }}
              >
                Sriharsha Majety
              </span>
            </div>

            <h3
              style={{
                margin: "4px 0 12px",
                fontSize: "1.2rem"
              }}
            >
              Swiggy
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.86rem",
                lineHeight: 1.5
              }}
            >

              <div>
                <strong
                  style={{
                    color: "var(--accent-yellow)"
                  }}
                >
                  🚀 Shuruat (2014):
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Bundl ke experience ke baad Bengaluru ke Koramangala
                  mein food delivery model start kiya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--accent-green)"
                  }}
                >
                  💡 Marketing Hack:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Brand campaigns aur live GPS tracking ne convenience
                  proposition ko strong banaya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "#FF7B84"
                  }}
                >
                  ⚠️ The Fall / Crisis:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Competition, high burn aur COVID ke dauran operational
                  challenges aaye.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--text-primary)"
                  }}
                >
                  🏆 Comeback:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Instamart, Dineout aur improved unit economics ke
                  through business expand hua.
                </p>
              </div>

            </div>

          </div>


          {/* AMAZON */}

          <div
            className="card"
            style={{
              padding: "22px",
              borderTop: "3px solid #FF9900"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span className="tag">
                Global E-Com
              </span>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)"
                }}
              >
                Jeff Bezos
              </span>
            </div>

            <h3
              style={{
                margin: "4px 0 12px",
                fontSize: "1.2rem"
              }}
            >
              Amazon
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.86rem",
                lineHeight: 1.5
              }}
            >

              <div>
                <strong
                  style={{
                    color: "var(--accent-yellow)"
                  }}
                >
                  🚀 Shuruat (1994):
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Online bookstore ke form mein start hua aur
                  gradually multiple product categories mein expand hua.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--accent-green)"
                  }}
                >
                  💡 Marketing Hack:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Amazon Prime ne delivery convenience ko customer
                  loyalty proposition ke saath connect kiya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "#FF7B84"
                  }}
                >
                  ⚠️ The Fall / Crisis:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Dot-com crash aur Fire Phone jaise setbacks ne
                  business ko important lessons diye.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--text-primary)"
                  }}
                >
                  🏆 Comeback:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  AWS, Marketplace aur diversified business model ne
                  company ko new growth engines diye.
                </p>
              </div>

            </div>

          </div>


          {/* FLIPKART */}

          <div
            className="card"
            style={{
              padding: "22px",
              borderTop:
                "3px solid var(--accent-blue)"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span className="tag blue">
                Indian E-Com
              </span>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)"
                }}
              >
                Sachin & Binny Bansal
              </span>
            </div>

            <h3
              style={{
                margin: "4px 0 12px",
                fontSize: "1.2rem"
              }}
            >
              Flipkart
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.86rem",
                lineHeight: 1.5
              }}
            >

              <div>
                <strong
                  style={{
                    color: "var(--accent-yellow)"
                  }}
                >
                  🚀 Shuruat (2007):
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Two ex-Amazon engineers ne online bookstore ke form
                  mein business start kiya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--accent-green)"
                  }}
                >
                  💡 Marketing Hack:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Cash on Delivery ne Indian customers ke online
                  shopping trust barrier ko reduce kiya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "#FF7B84"
                  }}
                >
                  ⚠️ The Fall / Crisis:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Mobile-first strategy aur intense competition ke
                  dauran business ko strategic changes karne pade.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--text-primary)"
                  }}
                >
                  🏆 Comeback:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Big Billion Days aur broader marketplace strategy
                  ne customer acquisition aur engagement support ki.
                </p>
              </div>

            </div>

          </div>


          {/* ZEPTO */}

          <div
            className="card"
            style={{
              padding: "22px",
              borderTop:
                "3px solid var(--accent-purple)"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}
            >
              <span className="tag purple">
                Speed Commerce
              </span>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-mono)"
                }}
              >
                Aadit & Kaivalya
              </span>
            </div>

            <h3
              style={{
                margin: "4px 0 12px",
                fontSize: "1.2rem"
              }}
            >
              Zepto
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.86rem",
                lineHeight: 1.5
              }}
            >

              <div>
                <strong
                  style={{
                    color: "var(--accent-yellow)"
                  }}
                >
                  🚀 Shuruat (2021):
                </strong>

                <p style={{ marginTop: "2px" }}>
                  COVID period ke time mein founders ne quick-commerce model
                  ke saath 10-minute grocery delivery proposition build kiya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--accent-green)"
                  }}
                >
                  💡 Marketing Hack:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Hyper-dense dark stores aur speed-focused communication
                  ne customer proposition ko differentiate kiya.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "#FF7B84"
                  }}
                >
                  ⚠️ The Fall / Crisis:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Funding environment aur high operating costs ke
                  chalte profitability ek major challenge raha.
                </p>
              </div>


              <div>
                <strong
                  style={{
                    color: "var(--text-primary)"
                  }}
                >
                  🏆 Comeback:
                </strong>

                <p style={{ marginTop: "2px" }}>
                  Zepto Cafe aur advertising jaise additional revenue
                  streams ke through business model diversify kiya.
                </p>
              </div>

            </div>

          </div>

        </div>


        {/* =========================
            MOMENT MARKETING
        ========================= */}

        <section className="notification-lab">
          <div className="section-head">
            <span className="tag red">Moment marketing studio</span>
            <h2>Notification Preview & Manual Sender</h2>
            <p>Explore sample campaigns, then create your own message and send a test browser notification.</p>
          </div>

          <div className="notification-lab-grid">
            <div className="card notification-samples">
              <h3>Try a marketing moment</h3>
              <p className="notification-help">Select a situation to preview how a brand changes its message.</p>
              <div className="channel-filters">
                <button type="button" className={`filter-chip ${scenario === "ipl" ? "active" : ""}`} onClick={() => setScenario("ipl")}>🏏 IPL</button>
                <button type="button" className={`filter-chip ${scenario === "rain" ? "active" : ""}`} onClick={() => setScenario("rain")}>🌧️ Rain</button>
                <button type="button" className={`filter-chip ${scenario === "midnight" ? "active" : ""}`} onClick={() => setScenario("midnight")}>🌙 Late night</button>
                <button type="button" className={`filter-chip ${scenario === "diwali" ? "active" : ""}`} onClick={() => setScenario("diwali")}>✨ Festival</button>
              </div>

              <div className="phone-mockup sample-phone">
                <div className="phone-speaker" />
                <div className="push-card" style={{ margin: 0 }}>
                  <div className="push-header">
                    <div className="push-app">
                      <span className={`app-icon ${activeNotification.iconClass}`}>{activeNotification.icon}</span>
                      <span>{activeNotification.app}</span>
                    </div>
                    <span className="push-time">{activeNotification.time}</span>
                  </div>
                  <div className="push-title">{activeNotification.title}</div>
                  <div className="push-body">{activeNotification.body}</div>
                </div>
              </div>
            </div>

            <div className="card notification-composer">
              <div className="composer-heading">
                <div>
                  <span className="tag green">Create your own</span>
                  <h3>Manual Notification Sender</h3>
                </div>
                <span className="composer-icon">✉</span>
              </div>
              <div className="form-group">
                <label htmlFor="customApp">Brand / app name</label>
                <select id="customApp" className="calc-input" value={customApp} onChange={(e) => setCustomApp(e.target.value)}>
                  <option>Zomato</option>
                  <option>Blinkit</option>
                  <option>My Startup</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="customTitle">Notification title</label>
                <input id="customTitle" className="calc-input" maxLength="60" value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)} placeholder="Write a short catchy title" />
                <small className="field-count">{customTitle.length}/60</small>
              </div>
              <div className="form-group">
                <label htmlFor="customBody">Notification message</label>
                <textarea id="customBody" className="calc-input notification-textarea" maxLength="180" value={customBody}
                  onChange={(e) => setCustomBody(e.target.value)} placeholder="Write your campaign message..." />
                <small className="field-count">{customBody.length}/180</small>
              </div>
              <div className="notification-live-preview">
                <span>LIVE PREVIEW</span>
                <strong>{customApp}</strong>
                <b>{customTitle || "Your notification title"}</b>
                <p>{customBody || "Your notification message will appear here."}</p>
              </div>
              <button type="button" className="btn btn-primary send-notification-btn" onClick={sendCustomNotification}>
                Send test notification →
              </button>
              {notificationStatus && <p className="notification-status" role="status">{notificationStatus}</p>}
              <p className="notification-disclaimer">This is a local browser demo. It does not send messages to real customers or to Zomato/Blinkit users. Browser permission may be required.</p>
            </div>
          </div>

          {sentNotifications.length > 0 && (
            <div className="notification-history card">
              <div className="history-heading">
                <div><h3>Recent test notifications</h3><p>Latest messages created in this session</p></div>
                <button type="button" className="calc-small-btn" onClick={clearNotificationHistory}>Clear history</button>
              </div>
              {sentNotifications.map((item) => (
                <div className="history-item" key={item.id}>
                  <div><strong>{item.title}</strong><p>{item.app} · {item.body}</p></div>
                  <time>{item.time}</time>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* BILLBOARD */}

        <div className="card billboard-feature" style={{ padding: "24px", textAlign: "center", margin: "36px 0 48px" }}>
          <span className="tag">The Famous Billboard War</span>
          <h3 style={{ margin: "10px 0 6px" }}>"Doodh vs Kheer" OOH Campaign</h3>
          <p style={{ fontSize: "0.88rem", marginBottom: "14px" }}>
            Sunny Deol ke classic dialogue ko twist karke brands ne social-media attention generate ki.
          </p>
          <div className="billboard-container" style={{ margin: "10px 0" }}>
            <div className="billboard-box blinkit-bb" style={{ padding: "18px 12px", minHeight: "110px" }}>
              <div className="billboard-text" style={{ fontSize: "1.15rem" }}>Doodh mangoge,<br />doodh denge!</div>
              <div className="billboard-tagline" style={{ fontSize: "0.75rem" }}>Blinkit • 10 Mins</div>
            </div>
            <div className="billboard-box zomato-bb" style={{ padding: "18px 12px", minHeight: "110px" }}>
              <div className="billboard-text" style={{ fontSize: "1.15rem" }}>Kheer mangoge,<br />kheer denge!</div>
              <div className="billboard-tagline" style={{ fontSize: "0.75rem" }}>Zomato • Delivery</div>
            </div>
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", marginTop: "8px" }}>
            Viral brand interactions show how context-based marketing can create attention.
          </p>
        </div>

        {/* =========================
            GOLDEN RULES
        ========================= */}

        <div className="orbit-divider">
          Founder Ke Liye 3 Golden Rules
        </div>


        <div
          className="grid grid-3"
          style={{ marginBottom: "60px" }}
        >

          <div className="card">

            <span className="tag green">
              Rule 1
            </span>

            <h3>
              PMF se pehle burn mat karo
            </h3>

            <p>
              Paid ads se customer khareedna aasaan hai, par agar
              product mein dum nahi toh customers chhod kar chale jayenge.
            </p>

          </div>


          <div className="card">

            <span className="tag red">
              Rule 2
            </span>

            <h3>
              Partners ko mat sataao
            </h3>

            <p>
              Platform business mein supply-side partners ka experience
              bhi important hota hai. Sustainable growth ke liye
              ecosystem ko balance karna zaroori hai.
            </p>

          </div>


          <div className="card">

            <span className="tag">
              Rule 3
            </span>

            <h3>
              Speed hi marketing hai
            </h3>

            <p>
              Convenience aur customer ka time bachana strong
              word-of-mouth create kar sakta hai.
            </p>

          </div>

        </div>


        {/* =========================
            NAVIGATION CTA
        ========================= */}

        <div
          className="cta-row"
          style={{
            marginBottom: "80px",
            justifyContent: "center"
          }}
        >

          <a
            href="/roadmap"
            className="btn btn-primary"
          >
            Ab Startup Roadmap Samjho →
          </a>

          <a
            href="/skills"
            className="btn btn-ghost"
          >
            Skills Self-Check Karo
          </a>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default Fundamentals;
