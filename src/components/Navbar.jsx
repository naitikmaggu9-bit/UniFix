import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

/**
 * Navbar Component (UniFix 2.0)
 * Demonstrates: React Router NavLink active states, mobile hamburger drawer,
 * demonstration authentication role switcher, keyboard accessible navigation.
 * (Syllabus: Lectures 37-42 & Lectures 43-48)
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    try {
      return (
        document.documentElement.getAttribute("data-theme") === "dark" ||
        localStorage.getItem("unifix_theme") === "dark"
      );
    } catch {
      return false;
    }
  });
  const { currentUser, isAdmin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("unifix_theme", nextDark ? "dark" : "light");
    } catch {}
  };

  const handleLogout = () => {
    closeMobileMenu();
    logout();
    showToast({
      type: "info",
      title: "Signed Out",
      message: "Returned to UniFix login page."
    });
    navigate("/", { replace: true });
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      {/* Top University Context Bar */}
      <div className="top-uni-bar">
        <div className="container top-uni-content">
          <span className="uni-tag">
            🏛️ Chitkara University • Campus Facilities & Maintenance Portal
          </span>
          <div className="top-uni-right">
            <span className="eval-tag">📞 24x7 Helpdesk: 1800-267-1999</span>
            <button
              type="button"
              className="role-switcher-btn"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? "☀️ Light" : "🌙 Dark"}
            </button>
            <button
              type="button"
              className="role-switcher-btn"
              onClick={handleLogout}
              title="Sign out and return to login page"
            >
              Logout ↪
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="navbar container" aria-label="Main Navigation">
        {/* Logo & Brand Link */}
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <div className="brand-icon" aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">UniFix</span>
            <span className="brand-sub">Chitkara University</span>
          </div>
        </Link>

        {/* Navigation Links with URL-based active routing */}
        <ul className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              Command Center
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/complaints"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              Complaints
            </NavLink>
          </li>
          {isAdmin && (
            <li>
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                onClick={closeMobileMenu}
              >
                Admin Portal
              </NavLink>
            </li>
          )}
          <li>
            <NavLink
              to="/facilities"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              🗺️ Campus Facilities
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/feedback"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              Feedback
            </NavLink>
          </li>
        </ul>

        {/* Right Area: Profile Badge & Action Button & Hamburger */}
        <div className="nav-right-area">
          <Link
            to="/profile"
            className="user-profile-badge"
            title={`Signed in as ${currentUser.name}`}
            onClick={closeMobileMenu}
          >
            <span>{currentUser.avatar || "👤"}</span>
            <span className="user-badge-role">{currentUser.role}</span>
          </Link>

          <div className="nav-cta">
            <button
              className="btn btn-primary nav-action-btn"
              onClick={() => {
                closeMobileMenu();
                navigate("/report");
              }}
            >
              <span>+ Report Issue</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
