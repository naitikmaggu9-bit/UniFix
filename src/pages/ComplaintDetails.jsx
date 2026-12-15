import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useComplaints } from "../context/ComplaintContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import StatusBadge from "../components/common/StatusBadge";
import PriorityBadge from "../components/common/PriorityBadge";
import ComplaintTimeline from "../components/complaints/ComplaintTimeline";
import ComplaintCard from "../components/ComplaintCard";
import EmptyState from "../components/common/EmptyState";
import SkeletonLoader from "../components/common/SkeletonLoader";

export function ComplaintDetails() {
  const { id } = useParams();
  const { complaints, toggleUpvote, updateStatus, submitFeedback, loading } = useComplaints();
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [selectedRating, setSelectedRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

  const [showReopenBox, setShowReopenBox] = useState(false);
  const [reopenReason, setReopenReason] = useState("");
  const [isReopening, setIsReopening] = useState(false);

  if (loading) {
    return (
      <div className="details-page container animate-fade-in" style={{ padding: "40px 0" }}>
        <SkeletonLoader count={1} />
      </div>
    );
  }

  const complaint = complaints.find((c) => String(c.id) === String(id));

  if (!complaint) {
    return (
      <div className="details-page container animate-fade-in">
        <EmptyState
          icon="❓"
          title="Campus Grievance Not Found"
          description={`No record exists for ticket #${id}. It may have been removed or the ID was mistyped.`}
          actionLabel="← Return to Complaints Feed"
          onAction={() => navigate("/complaints")}
        />
      </div>
    );
  }

  const userEmail = currentUser?.email || "student@chitkara.edu.in";
  const hasUpvoted = complaint.upvotedBy?.includes(userEmail);
  const ticketId = `#UNIFIX-${String(complaint.id).slice(-4)}`;

  const handleCopyTicket = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(ticketId).catch(() => {});
    }
    showToast({
      type: "info",
      title: "Copied",
      message: `${ticketId} copied to clipboard.`
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `UniFix Ticket: ${complaint.title}`,
        text: `Campus Issue: ${complaint.title} at ${complaint.location}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      handleCopyTicket();
    }
  };

  const isResolved = (complaint.status || "").toLowerCase() === "resolved";

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (selectedRating < 1) {
      setFeedbackError("Please select a rating from 1 to 5 stars.");
      return;
    }

    setFeedbackError("");
    setIsSubmittingFeedback(true);
    try {
      await submitFeedback(complaint.id, selectedRating, feedbackComment);
      setFeedbackComment("");
      setSelectedRating(0);
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  const handleConfirmReopen = async () => {
    setIsReopening(true);
    try {
      const note = reopenReason.trim() || "Student reopened ticket: issue not resolved.";
      await updateStatus(complaint.id, "Pending", note);
      setShowReopenBox(false);
      setReopenReason("");
    } finally {
      setIsReopening(false);
    }
  };

  const relatedComplaints = complaints
    .filter(
      (c) =>
        String(c.id) !== String(complaint.id) &&
        c.category.toLowerCase().includes(complaint.category.split(" ")[0].toLowerCase())
    )
    .slice(0, 3);

  return (
    <div className="details-page container animate-fade-in">
      {/* Breadcrumbs Navigation */}
      <nav className="details-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/complaints">Complaints</Link>
        <span>›</span>
        <span style={{ color: "var(--text-main)", fontWeight: 600 }}>{ticketId}</span>
      </nav>

      {/* Main Details Card */}
      <article className="details-card">
        {/* Header Row */}
        <div className="details-header-row">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <span className="details-ticket-id">{ticketId}</span>
              <button
                type="button"
                className="btn-card-action"
                onClick={handleCopyTicket}
                title="Copy ticket ID"
              >
                📋 Copy ID
              </button>
            </div>
            <h1 className="details-title">{complaint.title}</h1>
            <div className="details-badges-bar">
              <StatusBadge status={complaint.status} />
              <PriorityBadge priority={complaint.priority} />
              <span className="category-badge">{complaint.category}</span>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                🗓️ Reported: {complaint.date}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              className={`upvote-btn ${hasUpvoted ? "upvoted" : ""}`}
              onClick={() => toggleUpvote(complaint.id)}
              aria-pressed={hasUpvoted}
            >
              <span className="upvote-arrow">▲</span>
              <span className="upvote-text">{hasUpvoted ? "Upvoted" : "Upvote"}</span>
              <span className="upvote-count">{complaint.upvotes || 0}</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleShare}>
              🔗 Share
            </button>
          </div>
        </div>

        {/* 4-Item Metadata Grid */}
        <div className="details-meta-grid">
          <div className="meta-item">
            <span className="meta-label">Campus Location</span>
            <span className="meta-value">📍 {complaint.location}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Maintenance Department</span>
            <span className="meta-value">🏢 {complaint.department || "General Maintenance"}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Reported By</span>
            <span className="meta-value">👤 {complaint.studentName || "Campus Student"}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Community Interest</span>
            <span className="meta-value">👍 {complaint.upvotes || 0} Student Upvotes</span>
          </div>
        </div>

        {/* Detailed Description */}
        <div>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "8px", color: "var(--text-main)" }}>
            Incident Details & Impact
          </h2>
          <div className="details-description-box">
            <p style={{ fontSize: "0.98rem", lineHeight: 1.65, color: "var(--text-main)" }}>
              {complaint.description}
            </p>
          </div>
        </div>

        {/* Lifecycle Tracking Timeline */}
        <div>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "8px", color: "var(--text-main)" }}>
            Verified Resolution Timeline
          </h2>
          <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "16px" }}>
            Campus estate maintenance status updates recorded in transparent chronological order.
          </p>
          <ComplaintTimeline currentStatus={complaint.status} events={complaint.timeline} />
        </div>

        {/* Student Feedback Rating & Reopen Ticket (only for Resolved complaints) */}
        {isResolved && (
          <section
            aria-label="Resolution Feedback"
            style={{
              marginTop: "24px",
              padding: "20px 24px",
              backgroundColor: "var(--bg-subtle)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-color)"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "14px"
              }}
            >
              <div>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-main)", margin: 0 }}>
                  Resolution Feedback & Verification
                </h2>
                <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", margin: "4px 0 0" }}>
                  Satisfied with the repair? Rate the resolution below, or reopen the ticket if the issue persists.
                </p>
              </div>

              {!showReopenBox && (
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setShowReopenBox(true)}
                >
                  ↺ Not Fixed? Reopen Ticket
                </button>
              )}
            </div>

            {/* Saved Feedback Summary OR Rating Form */}
            {complaint.feedback ? (
              <div
                style={{
                  backgroundColor: "var(--bg-surface)",
                  padding: "14px 16px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <span style={{ color: "#f59e0b", fontSize: "1.15rem", letterSpacing: "2px" }}>
                    {"★".repeat(complaint.feedback.rating)}
                    {"☆".repeat(5 - complaint.feedback.rating)}
                  </span>
                  <strong style={{ color: "var(--text-main)", fontSize: "0.92rem" }}>
                    Rated {complaint.feedback.rating} / 5
                  </strong>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    by {complaint.feedback.submittedBy} • {complaint.feedback.submittedAt}
                  </span>
                </div>
                {complaint.feedback.comment && (
                  <p style={{ margin: "8px 0 0", fontSize: "0.9rem", color: "var(--text-body)" }}>
                    “{complaint.feedback.comment}”
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text-main)" }}>
                    Rate Repair Quality:
                  </span>
                  <div role="group" aria-label="Star rating" style={{ display: "flex", gap: "4px" }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          setSelectedRating(star);
                          setFeedbackError("");
                        }}
                        aria-label={`Rate ${star} out of 5 stars`}
                        aria-pressed={selectedRating >= star}
                        style={{
                          background: "var(--bg-surface)",
                          border: `1px solid ${selectedRating >= star ? "#f59e0b" : "var(--border-color)"}`,
                          borderRadius: "var(--radius-sm)",
                          padding: "4px 10px",
                          fontSize: "1.15rem",
                          cursor: "pointer",
                          color: selectedRating >= star ? "#f59e0b" : "var(--text-muted)"
                        }}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  {selectedRating > 0 && (
                    <span style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--text-muted)" }}>
                      ({selectedRating}/5)
                    </span>
                  )}
                </div>

                {feedbackError && (
                  <span className="field-error-text">⚠️ {feedbackError}</span>
                )}

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <input
                    type="text"
                    className="form-input"
                    style={{ flex: 1, minWidth: "220px" }}
                    placeholder="Optional comment about the resolution..."
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    aria-label="Feedback comment"
                  />
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                    disabled={isSubmittingFeedback}
                  >
                    {isSubmittingFeedback ? "Submitting..." : "Submit Rating"}
                  </button>
                </div>
              </form>
            )}

            {/* Inline Reopen Ticket Confirmation */}
            {showReopenBox && (
              <div
                style={{
                  marginTop: "14px",
                  padding: "14px 16px",
                  backgroundColor: "var(--bg-surface)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--primary-border)"
                }}
              >
                <label
                  htmlFor="reopenReason"
                  style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, marginBottom: "8px", color: "var(--text-main)" }}
                >
                  Why are you reopening this ticket? (Optional)
                </label>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <input
                    id="reopenReason"
                    type="text"
                    className="form-input"
                    style={{ flex: 1, minWidth: "220px" }}
                    placeholder="e.g. Tap is still leaking after maintenance visit"
                    value={reopenReason}
                    onChange={(e) => setReopenReason(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleConfirmReopen}
                    disabled={isReopening}
                  >
                    {isReopening ? "Reopening..." : "Confirm Reopen"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setShowReopenBox(false);
                      setReopenReason("");
                    }}
                    disabled={isReopening}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </article>

      {/* Related Complaints */}
      {relatedComplaints.length > 0 && (
        <section className="related-section">
          <h2 className="related-title">
            Related Issues in {complaint.category}
          </h2>
          <div className="activity-grid">
            {relatedComplaints.map((item) => (
              <ComplaintCard key={item.id} complaint={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ComplaintDetails;
