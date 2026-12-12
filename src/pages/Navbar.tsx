import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const RESUME_URL =
  "https://drive.google.com/file/d/1KTq4Jw1VlDCwXYfa98fnNRPZxkaNUcOV/view?usp=sharing";

const navLinks = [
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu and return to top when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    if (!location.hash) window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  return (
    <header className={`navbar ${scrolled || mobileMenuOpen ? "navbar--scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" aria-label="Kurt Ken Grava, home">
          <span className="navbar-logo-mark" aria-hidden="true">KG</span>
          {/* <span className="navbar-logo-name">Kurt Ken Grava</span> */}
        </Link>

        <nav className="navbar-links" aria-label="Primary">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar-link ${active ? "navbar-link--active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cta"
        >
          Resume
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="navbar-mobile-btn"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-menu" className="navbar-mobile-menu" aria-label="Mobile">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar-mobile-link ${active ? "navbar-mobile-link--active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-mobile-link navbar-mobile-cta"
          >
            Resume
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
