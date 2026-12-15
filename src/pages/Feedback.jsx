import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const FEEDBACK_STORAGE_KEY = "unifix_campus_feedback_v1";

const DEFAULT_FEEDBACK_LIST = [
  {
    id: 101,
    studentName: "Ananya Patel",
    facilityArea: "Water & Sanitation",
    liked: true,
    rating: 5,
    views: "Turing Block washroom taps were unclogged and sanitized the same afternoon we reported it.",
    upgradeSuggestion: "Adding motion-sensor taps on the ground floor would reduce water wastage.",
    date: "22 Feb 2025"
  },
  {
    id: 102,
    studentName: "Aarav Sharma",
    facilityArea: "Wi-Fi & IT Support",
    liked: false,
    rating: 3,
    views: "IT team responds politely, though Hostel Block 3 still drops Wi-Fi during evening peak hours.",
    upgradeSuggestion: "Upgrade hallway access points to dual-band Wi-Fi 6 routers on 2nd and 3rd floors.",
    date: "24 Feb 2025"
  }
];

function getStoredFeedback() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(DEFAULT_FEEDBACK_LIST));
      return DEFAULT_FEEDBACK_LIST;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_FEEDBACK_LIST;
  } catch {
    return DEFAULT_FEEDBACK_LIST;
  }
}

/**
 * Feedback Page
 * Allows students to share views on completed work/facilities, rate satisfaction,
 * and suggest campus upgrades or improvements.
 */
export function Feedback() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const [feedbackList, setFeedbackList] = useState(getStoredFeedback);
  const [facilityArea, setFacilityArea] = useState("Wi-Fi & IT Support");
  const [liked, setLiked] = useState(true);
  const [rating, setRating] = useState(5);
  const [views, setViews] = useState("");
  const [upgradeSuggestion, setUpgradeSuggestion] = useState("");
  const [error, setError] = useState("");

  const facilityAreas = [
    "Wi-Fi & IT Support",
    "Electricity & Lighting",
    "Water & Sanitation",
    "Hostel Maintenance",
    "Classrooms & Labs",
    "Campus Facilities & Pathways",
    "Overall UniFix Portal"
  ];

  useEffect(() => {
    try {
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbackList));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [feedbackList]);

  const totalReviews = feedbackList.length;
  const satisfiedCount = feedbackList.filter((item) => item.liked).length;
  const satisfactionRate = totalReviews > 0 ? Math.round((satisfiedCount / totalReviews) * 100) : 0;
  const avgRating =
    totalReviews > 0
      ? (feedbackList.reduce((sum, item) => sum + (item.rating || 0), 0) / totalReviews).toFixed(1)
      : "0.0";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!views.trim() || views.trim().length < 10) {
      setError("Please share your views on the work or facility (at least 10 characters).");
      return;
    }

    setError("");
    const newEntry = {
      id: Date.now(),
      studentName: currentUser?.name || "Chitkara Student",
      facilityArea,
      liked,
      rating,
      views: views.trim(),
      upgradeSuggestion: upgradeSuggestion.trim(),
      date: new Date().toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    };

    setFeedbackList((prev) => [newEntry, ...prev]);
    setViews("");
    setUpgradeSuggestion("");
    setLiked(true);
    setRating(5);

    showToast({
      type: "success",
      title: "Feedback Submitted",
      message: "Thank you! Your views and upgrade suggestions have been recorded."
    });
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: "36px", paddingBottom: "64px" }}>
      {/* Page Header */}
      <div className="page-header" style={{ textAlign: "center", marginBottom: "28px" }}>
        <span className="badge-tag">Student Voice & Campus Upgrades</span>
        <h1 className="page-title">Campus Facility & Work Feedback</h1>
        <p className="page-subtitle">
          Let us know if you liked the maintenance work or campus facility, and share ideas for any upgrades needed.
        </p>
      </div>

      {/* Quick Feedback Summary Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginBottom: "28px"
        }}
      >
        <div
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-lg)",
            padding: "16px 20px",
            textAlign: "center"
          }}
        >
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--text-main)" }}>{totalReviews}</div>
          <div style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>Total Student Reviews</div>
        </div>
        <div
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-lg)",
            padding: "16px 20px",
            textAlign: "center"
          }}
        >
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#16a34a" }}>{satisfactionRate}%</div>
          <div style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>Liked Maintenance Work</div>
        </div>
        <div
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-lg)",
            padding: "16px 20px",
            textAlign: "center"
          }}
        >
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#f59e0b" }}>{avgRating} ★</div>
          <div style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>Average Facility Rating</div>
        </div>
      </div>

      {/* Two-Column Content: Form + Recent Feedback Feed */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "24px",
          alignItems: "start"
        }}
      >
        {/* Feedback Form Card */}
        <section
          aria-label="Submit campus feedback"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderRadius: "var(--radius-xl)",
            padding: "28px",
            border: "1px solid var(--border-color)",
            boxShadow: "var(--shadow-sm)"
          }}
        >
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "18px", color: "var(--text-main)" }}>
            Share Your Views & Upgrade Ideas
          </h2>

          {error && (
            <div
              style={{
                padding: "10px 12px",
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

          <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="form-group">
              <label htmlFor="facilityArea" className="form-label">
                Facility / Service Area
              </label>
              <select
                id="facilityArea"
                className="form-select"
                value={facilityArea}
                onChange={(e) => setFacilityArea(e.target.value)}
              >
                {facilityAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <span className="form-label">Did you like the work / facility?</span>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setLiked(true)}
                  aria-pressed={liked}
                  className={liked ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                  style={{ justifyContent: "center" }}
                >
                  👍 Yes, Liked It
                </button>
                <button
                  type="button"
                  onClick={() => setLiked(false)}
                  aria-pressed={!liked}
                  className={!liked ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                  style={{ justifyContent: "center" }}
                >
                  🔧 Needs Upgrade
                </button>
              </div>
            </div>

            <div className="form-group">
              <span className="form-label">Overall Rating ({rating}/5)</span>
              <div role="group" aria-label="Facility rating" style={{ display: "flex", gap: "6px" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5 stars`}
                    aria-pressed={rating >= star}
                    style={{
                      background: "var(--bg-subtle)",
                      border: `1px solid ${rating >= star ? "#f59e0b" : "var(--border-color)"}`,
                      borderRadius: "var(--radius-sm)",
                      padding: "6px 12px",
                      fontSize: "1.15rem",
                      cursor: "pointer",
                      color: rating >= star ? "#f59e0b" : "var(--text-muted)"
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="feedbackViews" className="form-label">
                Your Views on the Work / Facility <span className="req-star">*</span>
              </label>
              <textarea
                id="feedbackViews"
                rows="3"
                className="form-textarea"
                placeholder="Tell us what worked well or what needs attention..."
                value={views}
                onChange={(e) => setViews(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="upgradeSuggestion" className="form-label">
                Upgradation Needed (Optional)
              </label>
              <textarea
                id="upgradeSuggestion"
                rows="2"
                className="form-textarea"
                placeholder="Suggest any upgrades (e.g., faster Wi-Fi routers, extra water coolers, brighter LED lights)..."
                value={upgradeSuggestion}
                onChange={(e) => setUpgradeSuggestion(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Submit Feedback →
            </button>
          </form>
        </section>

        {/* Recent Student Feedback List */}
        <section aria-label="Recent student feedback" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-main)", margin: 0 }}>
            Recent Student Views ({feedbackList.length})
          </h2>

          {feedbackList.map((item) => (
            <article
              key={item.id}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderRadius: "var(--radius-lg)",
                padding: "20px",
                border: "1px solid var(--border-color)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <span className="category-badge">{item.facilityArea}</span>
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: "var(--radius-full)",
                    backgroundColor: item.liked ? "#dcfce7" : "#fef3c7",
                    color: item.liked ? "#166534" : "#92400e"
                  }}
                >
                  {item.liked ? "👍 Liked Work" : "🔧 Upgrade Suggested"}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem" }}>
                <span style={{ color: "#f59e0b", letterSpacing: "1px" }}>
                  {"★".repeat(item.rating)}
                  {"☆".repeat(5 - item.rating)}
                </span>
                <strong style={{ color: "var(--text-main)" }}>{item.studentName}</strong>
                <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>• {item.date}</span>
              </div>

              <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.55, color: "var(--text-body)" }}>
                {item.views}
              </p>

              {item.upgradeSuggestion && (
                <div
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    padding: "10px 12px",
                    borderRadius: "var(--radius-md)",
                    borderLeft: "3px solid var(--primary)",
                    fontSize: "0.85rem",
                    color: "var(--text-main)"
                  }}
                >
                  <strong>Suggested Upgrade:</strong> {item.upgradeSuggestion}
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Feedback;
