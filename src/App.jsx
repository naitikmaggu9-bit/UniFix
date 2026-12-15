import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ComplaintProvider } from "./context/ComplaintContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToastContainer from "./components/common/ToastContainer";
import ScrollToTop from "./components/common/ScrollToTop";

// Keep Login eagerly loaded so the sign-in screen appears immediately when opening the site
import Login from "./pages/Login";

// Lazy load application pages to split bundle chunks and improve initial load performance (Lectures 73-78)
const Home = lazy(() => import("./pages/Home"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const Complaints = lazy(() => import("./pages/Complaints"));
const ComplaintDetails = lazy(() => import("./pages/ComplaintDetails"));
const ReportIssue = lazy(() => import("./pages/ReportIssue"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const CampusMap = lazy(() => import("./pages/CampusMap"));
const Feedback = lazy(() => import("./pages/Feedback"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageLoadingFallback = (
  <div
    role="status"
    style={{
      textAlign: "center",
      padding: "48px 16px",
      color: "var(--text-muted)",
      fontWeight: 500
    }}
  >
    Loading page...
  </div>
);

/**
 * Main Layout Shell
 * Shared persistent layout providing University Context Bar, Navbar, Main Content Area, and Footer.
 * Wraps <Outlet /> in React.Suspense to show a simple loading message while lazy pages load.
 * (Syllabus: Lectures 43-48, Lectures 73-78)
 */
function MainLayout() {
  return (
    <div className="app-container">
      {/* Universal Floating Toast Container */}
      <ToastContainer />

      {/* Main Top Navigation */}
      <Navbar />

      {/* Routed Page Content with Lazy Loading Fallback */}
      <main className="main-content">
        <Suspense fallback={PageLoadingFallback}>
          <Outlet />
        </Suspense>
      </main>

      {/* Shared Campus Footer */}
      <Footer />
    </div>
  );
}

/**
 * Route Gatekeeper
 * Shows the Login page first whenever the user opens the website unauthenticated.
 * Once authenticated as Student or Admin, enables all UniFix routes.
 */
function AppRoutes() {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) {
    return (
      <>
        <ToastContainer />
        <Suspense fallback={PageLoadingFallback}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </>
    );
  }

  return (
    <Routes>
      {/* Main Shared Layout Route */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="complaints/:id" element={<ComplaintDetails />} />
        <Route path="report" element={<ReportIssue />} />
        <Route path="admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/" replace />} />
        <Route path="facilities" element={<CampusMap />} />
        <Route path="campus-map" element={<CampusMap />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="login" element={<Navigate to={isAdmin ? "/admin" : "/"} replace />} />
        <Route path="register" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

/**
 * Root Application Component (UniFix 2.0)
 * Wraps application in Context Providers and establishes URL-based React Router structure.
 * (Syllabus: Lectures 37-42, Lectures 49-54)
 */
export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ComplaintProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AppRoutes />
          </BrowserRouter>
        </ComplaintProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
