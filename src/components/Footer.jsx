import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Footer Component (UniFix 2.0)
 * Comprehensive campus technology footer with React Router links,
 * campus maintenance unit contacts, and university credentials.
 * (Syllabus: Lectures 1-6 & Lectures 43-48)
 */
export function Footer() {
  const { isAdmin } = useAuth();
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-content">
        {/* Project & Institution Info */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <span className="footer-logo">UniFix</span>
            <span className="footer-uni">Chitkara University</span>
          </div>
          <p className="footer-tagline">"Your Campus, Connected • Report. Track. Resolve."</p>
          <p className="footer-desc">
            A next-generation centralized campus issue reporting and operations platform
            engineered for students, faculty, and administrative departments.
          </p>
          <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span className="badge-tag" style={{ margin: 0, fontSize: "0.72rem", backgroundColor: "var(--bg-subtle)", color: "var(--text-main)" }}>
              Chitkara University
            </span>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Platform Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Campus Home</Link></li>
            <li><Link to="/dashboard">Student Command Center</Link></li>
            <li><Link to="/complaints">Campus Complaints Feed</Link></li>
            <li><Link to="/report">Report Maintenance Issue</Link></li>
            {isAdmin && (
              <li><Link to="/admin">Admin Management Portal</Link></li>
            )}
            <li><Link to="/facilities">🗺️ Campus Facilities & Map</Link></li>
            <li><Link to="/feedback">Campus Feedback</Link></li>
          </ul>
        </div>

        {/* Campus Support & Emergency Units */}
        <div className="footer-col team-col">
          <h4 className="footer-heading">Campus Maintenance Units</h4>
          <ul className="team-list">
            <li>
              <span className="member-role">⚡ Electrical & AC:</span>
              <span className="member-desc">Galileo Block, Ext. 402</span>
            </li>
            <li>
              <span className="member-role">🏢 Hostel Care:</span>
              <span className="member-desc">Hostel Block 3 Office, Ext. 312</span>
            </li>
            <li>
              <span className="member-role">📶 IT & NOC:</span>
              <span className="member-desc">Turing Center, Room 108</span>
            </li>
            <li>
              <span className="member-role">🚰 Water & Sanitation:</span>
              <span className="member-desc">Newton Block Ground Office</span>
            </li>
            <li>
              <span className="member-role">📞 Campus Emergency:</span>
              <span className="member-desc">1800-267-1999 (24x7)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} UniFix • Chitkara University Campus Operations.</p>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <Link to="/settings" style={{ fontSize: "0.85rem", color: "inherit" }}>Settings</Link>
            <span>•</span>
            <Link to="/profile" style={{ fontSize: "0.85rem", color: "inherit" }}>My Profile</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
