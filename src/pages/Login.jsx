import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

/**
 * Login Page (UniFix Entry Gate)
 * Features a 2-option Student / Admin role switcher combined directly into the login screen.
 */
export function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname;

  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isAdminRole = role === "admin";

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your campus email address.");
      return;
    }

    login(email.trim(), role);
    showToast({
      type: "success",
      title: "Authenticated",
      message: `Signed in as ${isAdminRole ? "Campus Administrator" : "Student"}.`
    });
    navigate(isAdminRole ? "/admin" : from || "/", { replace: true });
  };

  const handleQuickDemoLogin = () => {
    if (isAdminRole) {
      login("admin@chitkara.edu.in", "admin");
      showToast({
        type: "success",
        title: "Administrator Persona",
        message: "Signed in as Dr. Sandeep Chauhan (Admin)."
      });
      navigate("/admin", { replace: true });
    } else {
      login("aarav.sharma@chitkara.edu.in", "student");
      showToast({
        type: "success",
        title: "Student Demo Persona",
        message: "Signed in as Aarav Sharma (Student)."
      });
      navigate(from || "/", { replace: true });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "32px 16px",
        backgroundColor: "var(--bg-page)"
      }}
    >
      {/* University Context Header */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "6px"
          }}
        >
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
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-main)", lineHeight: 1.1 }}>
              UniFix
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
              Chitkara University • Campus Portal
            </div>
          </div>
        </div>
      </div>

      {/* Main Login Card */}
      <div
        className="animate-fade-in"
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "var(--bg-surface)",
          borderRadius: "var(--radius-xl)",
          padding: "32px",
          border: "1px solid var(--border-color)",
          boxShadow: "var(--shadow-md)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div className="badge-tag">Chitkara Single Sign-On</div>
          <h1 style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--text-main)", margin: "6px 0 4px" }}>
            Sign In to UniFix
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", margin: 0 }}>
            {isAdminRole
              ? "Sign in as Campus Administrator to manage and resolve grievances."
              : "Sign in as a Student to report campus issues and track resolutions."}
          </p>
        </div>

        {/* 2-Option Switch: Student vs Admin */}
        <div
          role="group"
          aria-label="Switch login role"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            padding: "6px",
            backgroundColor: "var(--bg-subtle)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-color)",
            marginBottom: "20px"
          }}
        >
          <button
            type="button"
            onClick={() => handleRoleSelect("student")}
            aria-pressed={!isAdminRole}
            style={{
              padding: "10px 12px",
              borderRadius: "var(--radius-md)",
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.86rem",
              transition: "all var(--transition-fast)",
              backgroundColor: !isAdminRole ? "var(--primary)" : "transparent",
              color: !isAdminRole ? "#ffffff" : "var(--text-muted)",
              boxShadow: !isAdminRole ? "var(--shadow-sm)" : "none"
            }}
          >
            👨‍🎓 Switch to Student
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect("admin")}
            aria-pressed={isAdminRole}
            style={{
              padding: "10px 12px",
              borderRadius: "var(--radius-md)",
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.86rem",
              transition: "all var(--transition-fast)",
              backgroundColor: isAdminRole ? "var(--primary)" : "transparent",
              color: isAdminRole ? "#ffffff" : "var(--text-muted)",
              boxShadow: isAdminRole ? "var(--shadow-sm)" : "none"
            }}
          >
            🏛️ Switch to Admin
          </button>
        </div>

        {/* One-Click Demo Sign In for the Selected Mode */}
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ width: "100%", justifyContent: "center", marginBottom: "16px" }}
          onClick={handleQuickDemoLogin}
        >
          {isAdminRole
            ? "🛡️ Quick Demo Login: Administrator (Dr. Sandeep)"
            : "⚡ Quick Demo Login: Student (Aarav Sharma)"}
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            margin: "14px 0",
            color: "var(--text-muted)",
            fontSize: "0.8rem"
          }}
        >
          <hr style={{ flex: 1, borderColor: "var(--border-color)" }} />
          <span>or sign in manually</span>
          <hr style={{ flex: 1, borderColor: "var(--border-color)" }} />
        </div>

        {error && (
          <div
            style={{
              padding: "10px",
              backgroundColor: "#fee2e2",
              color: "#991b1b",
              borderRadius: "var(--radius-md)",
              fontSize: "0.85rem",
              marginBottom: "14px"
            }}
          >
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="form-group">
            <label htmlFor="loginEmail" className="form-label">
              {isAdminRole ? "Administrator Email" : "Student Campus Email"}
            </label>
            <input
              id="loginEmail"
              type="email"
              className="form-input"
              placeholder={isAdminRole ? "admin@chitkara.edu.in" : "aarav.sharma@chitkara.edu.in"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="loginPassword" className="form-label">
              Password
            </label>
            <input
              id="loginPassword"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              (Any password accepted for demonstration purposes)
            </span>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "6px" }}>
            {isAdminRole ? "Sign In as Admin →" : "Sign In as Student →"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "18px", fontSize: "0.86rem", color: "var(--text-muted)" }}>
          New student?{" "}
          <Link to="/register" style={{ color: "var(--primary)", fontWeight: 700 }}>
            Register Student Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
