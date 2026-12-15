import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./common/StatusBadge";
import PriorityBadge from "./common/PriorityBadge";
import { useComplaints } from "../context/ComplaintContext";
import { useAuth } from "../context/AuthContext";

/**
 * ComplaintCard Component
 * Displays individual campus complaint with live upvoting, quick view, and routing.
 * Demonstrates: Component props, Context integration, accessible button nesting, conditional rendering
 * (Syllabus: Lectures 25-30, Lectures 49-54)
 */
function ComplaintCard(props) {
  // Support either full complaint object prop or individual props for backwards compatibility
  const complaint = props.complaint || props;
  const {
    id,
    title,
    category,
    location,
    status,
    upvotes = 0,
    upvotedBy = [],
    description,
    date,
    priority = "Medium"
  } = complaint;

  const { onQuickView } = props;
  const { toggleUpvote } = useComplaints();
  const { currentUser } = useAuth();

  const userEmail = currentUser?.email || "student@chitkara.edu.in";
  const hasUpvoted = upvotedBy?.includes(userEmail);

  const getCategoryIcon = () => {
    switch (category) {
      case "Wi-Fi & Internet":
      case "Wi-Fi":
        return "📶";
      case "Electricity & Lights":
      case "Electricity":
        return "⚡";
      case "Water Leakage":
      case "Water":
        return "🚰";
      case "Cleanliness & Sanitation":
      case "Cleanliness":
        return "🧹";
      case "Hostel Maintenance":
      case "Hostel":
        return "🏢";
      case "Furniture & Classrooms":
      case "Maintenance":
        return "🔧";
      default:
        return "📋";
    }
  };

  const handleUpvoteClick = (e) => {
    e.stopPropagation();
    if (id) {
      toggleUpvote(id);
    }
  };

  const handleQuickViewClick = (e) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(complaint);
    }
  };

  const getProgressClass = () => {
    const s = (status || "").toLowerCase();
    if (s === "resolved") return "prog-resolved";
    if (s === "in progress") return "prog-progress";
    if (s === "under review" || s === "review") return "prog-review";
    return "prog-pending";
  };

  return (
    <article className="complaint-card" aria-labelledby={`complaint-title-${id}`}>
      {/* Mini Progress Track */}
      <div className="card-mini-progress" title={`Status: ${status}`}>
        <div className={`card-mini-progress-fill ${getProgressClass()}`} />
      </div>

      {/* Top Meta: Category, Priority, and Status Badge */}
      <div className="card-top-meta">
        <span className="card-category">
          <span className="cat-icon">{getCategoryIcon()}</span>
          <span>{category}</span>
        </span>
        <div className="card-badges">
          <PriorityBadge priority={priority} />
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Accessible Title Link leading to details page */}
      {id ? (
        <Link to={`/complaints/${id}`} className="card-title-link">
          <h3 id={`complaint-title-${id}`} className="card-title">
            {title}
          </h3>
        </Link>
      ) : (
        <h3 className="card-title">{title}</h3>
      )}

      {/* Description */}
      {description && <p className="card-description">{description}</p>}

      {/* Location */}
      <div className="card-location">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <span>{location}</span>
      </div>

      {/* Footer Meta & Independent Actions */}
      <div className="card-footer">
        {date && <span className="card-date">🗓️ {date}</span>}

        <div className="card-actions">
          {onQuickView && (
            <button
              type="button"
              className="btn-card-action"
              onClick={handleQuickViewClick}
              title="Quick view details"
            >
              👁️ Quick View
            </button>
          )}

          {id && (
            <Link
              to={`/complaints/${id}`}
              className="btn-card-action"
              title="View full tracking timeline"
            >
              Track →
            </Link>
          )}

          <button
            type="button"
            className={`upvote-btn ${hasUpvoted ? "upvoted" : ""}`}
            onClick={handleUpvoteClick}
            title={hasUpvoted ? "Remove Upvote" : "Upvote this campus issue"}
            aria-pressed={hasUpvoted}
          >
            <span className="upvote-arrow">▲</span>
            <span className="upvote-text">Upvote</span>
            <span className="upvote-count">{upvotes}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ComplaintCard;
