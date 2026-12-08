import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useDictionary } from "../context/DictionaryContext";


function Navbar() {
  const { favorites } = useDictionary();
  const location = useLocation();
  const dropdownRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);

  // Built-in theme toggle (Agar aap ThemeContext use karte ho toh yahan apna hook laga sakte ho)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("startupverse_theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("startupverse_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // TODO: Agar aapke paas CartContext hai toh cartCount wahan se le aao:
  // const { cartItems } = useCart();
  const cartCount = 0;

  // Route change hone par mobile menu & dropdown band karo
  useEffect(() => {
    setMenuOpen(false);
    setLearnOpen(false);
  }, [location.pathname]);

  // Bahar click karne par dropdown band karo
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLearnOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isLearnActive = [
    "/roadmap",
    "/skills",
    "/fundamentals",
    "/dictionary",
    "/podcasts"
  ].includes(location.pathname);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        {/* BRAND LOGO */}
        <Link to="/" className="brand">
          <svg className="orbit-mark" viewBox="0 0 34 34" aria-hidden="true">
            <circle className="ring" cx="17" cy="17" r="15" />
            <circle className="ring" cx="17" cy="17" r="9" />
            <circle className="core" cx="17" cy="17" r="3" />
            <circle className="dot" cx="17" cy="2" r="2" />
          </svg>
          <span>
            Startup<span className="verse">Verse</span>
          </span>
        </Link>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* NAV LINKS */}
        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <ul>
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>

            {/* LEARN DROPDOWN (4 pages grouped cleanly) */}
            <li ref={dropdownRef} className={`nav-dropdown ${learnOpen ? "open" : ""}`}>
              <button
                type="button"
                className={`nav-dropdown-trigger ${isLearnActive ? "active" : ""}`}
                onClick={() => setLearnOpen((prev) => !prev)}
                aria-expanded={learnOpen}
              >
                Learn <span className="caret">▾</span>
              </button>

              {learnOpen && (
                <ul className="nav-dropdown-menu">
                  <li>
                    <NavLink to="/roadmap" onClick={() => setLearnOpen(false)}>
                      Roadmap
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/skills" onClick={() => setLearnOpen(false)}>
                      Skills
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/fundamentals" onClick={() => setLearnOpen(false)}>
                      Market Fundamentals
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/dictionary" onClick={() => setLearnOpen(false)}>
                      Dictionary
                      {favorites?.length > 0 && (
                        <span className="nav-fav-badge">★ {favorites.length}</span>
                      )}
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/podcasts" onClick={() => setLearnOpen(false)}>
                      Podcasts
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <NavLink to="/idea-generator">AI Ideas</NavLink>
            </li>

            <li>
              <NavLink to="/resources">Resources</NavLink>
            </li>

            <li>
              <NavLink to="/cart" className="nav-cart-link">
                🛒 {cartCount > 0 ? `Cart (${cartCount})` : "Cart"}
              </NavLink>
            </li>

            <li>
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;