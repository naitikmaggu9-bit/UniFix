# UniFix 2.0 — Your Campus, Connected

> **Campus Issue Reporting & Facilities Operations Platform**  
> **Course:** 25CSE0203 / Front End Engineering-II (Lectures 1–72)  
> **Institution:** Chitkara University  
> **Tagline:** Report. Track. Resolve.  
> **Evaluation:** Project-Based Evaluation II  

---

## 📌 Executive Summary & Project Overview

**UniFix 2.0** transforms a basic college issue-reporting prototype into a modern, production-grade campus operations platform. It bridges students, resident hostelers, faculty, and university facilities administration into a single, cohesive, real-time operating ecosystem.

Students log verified campus grievances (Wi-Fi dropouts, electrical sparking, plumbing leakage, broken desks, or sanitation delays), track their tickets along a transparent 4-stage lifecycle timeline, and democratically upvote shared problems. Concurrently, the **Chitkara University Administration Operations Center** monitors live campus pulse metrics, reviews department workload distributions, routes tickets to specialized repair teams, and logs immutable audit trails.

---

## 🚀 Key Improvements: Evaluation I vs. Evaluation II

| Feature Area | Evaluation I (Baseline) | UniFix 2.0 (Evaluation II Master Build) |
| :--- | :--- | :--- |
| **Routing Architecture** | Single-page state switching (`activePage`) | True URL-based routing with **React Router**, dynamic parameters (`/complaints/:id`), persistent NavLinks, and 404 handling |
| **State Management** | Prop drilling through `App.jsx` root | Centralized **React Context API** (`ComplaintContext`, `AuthContext`, `ToastContext`) with zero prop drilling |
| **Data Persistence** | Volatile in-memory state | Persistent **Browser LocalStorage** with mock REST CRUD service layer, artificial network latency simulation, and audit logging |
| **Issue Discovery** | Basic text search & static filter buttons | **Debounced multi-field search** (`useDebounce`), multi-axis filter chips (Status, Category, Priority), sorting algorithms, grid/list view toggle, and pagination |
| **Ticket Lifecycle** | Static status text label | **4-Stage Visual Progress Timeline** (Submitted → Under Review → In Progress → Resolved) with chronological audit event notes |
| **Reporting Workflow** | Single long form with basic alerts | **3-Step Validated Stepper** (Identify → Details & Evidence → Review & Submit) with live char counters, image preview, and duplicate prevention |
| **Administrative Controls** | Simple table with basic buttons | **Operations Center** with department workload visual bars, status & department dropdowns, CSV data export, and accessible confirmation dialogs |
| **Third-Party REST API** | None | **Campus Facilities & Hazard Map** (`/facilities`): Live integration with the Open-Meteo REST API (Chitkara coordinates 30.516°N, 76.659°E), automated facility hazard assessments, and interactive 8-block campus health inspector |
| **UI Component System** | Ad-hoc styles & browser alerts | **Design System** with tokens in `index.css`, Light/Dark themes, Density modes, accessible `Modal`, `ConfirmDialog`, `ToastContainer`, `SkeletonLoader`, `StatCard`, and `Pagination` |
| **User Personalization** | Generic anonymous user | Multi-persona authentication (`Student` vs `Admin`), personalized Student Command Center (`/dashboard`), and user profile manager |

---

## 🏛️ Platform Architecture & Folder Structure

```text
UniiFix/
├── index.html                     # HTML5 entry with Outfit & Inter Google Fonts
├── vite.config.js                 # Vite bundler configuration
├── package.json                   # Dependencies (React 18, React Router, Lucide icons)
├── .env.example                   # Environment configuration template
├── README.md                      # Comprehensive documentation & viva guide
└── src/
    ├── main.jsx                   # React root hydration
    ├── App.jsx                    # Router configuration & Context Providers
    ├── index.css                  # Global design tokens, light/dark themes, badges
    ├── data/
    │   └── sampleComplaints.js    # Enriched Chitkara University initial dataset & announcements
    ├── context/
    │   ├── AuthContext.jsx        # Demo authentication, student/admin roles, profile persistence
    │   ├── ComplaintContext.jsx   # Global CRUD, live upvotes, status mutation, audit logs, memoized stats
    │   └── ToastContext.jsx       # Universal notification queue with automatic timeout dismissal
    ├── hooks/
    │   ├── useDebounce.js         # Custom hook for search debouncing (Lectures 31-36, 67-72)
    │   ├── useLocalStorage.js     # Custom hook for safe storage synchronization
    │   ├── useFetch.js            # Custom hook with AbortController, retry & error states
    │   ├── useComplaints.js       # Hook export for ComplaintContext
    │   ├── useAuth.js             # Hook export for AuthContext
    │   └── useToast.js            # Hook export for ToastContext
    ├── services/
    │   ├── api.js                 # Centralized HTTP request client with timeout & AbortController
    │   ├── complaintService.js    # Mock REST CRUD service layer with LocalStorage persistence
    │   └── campusWeatherService.js # Third-party Open-Meteo Campus Weather & Facility Telemetry REST API
    ├── components/
    │   ├── Navbar.jsx / .css      # Responsive navbar with university context bar, drawer, role switcher
    │   ├── Footer.jsx / .css      # University maintenance contacts, emergency units, links
    │   ├── ComplaintCard.jsx / .css # Reusable card with live upvoting, priority, quick view trigger
    │   ├── common/
    │   │   ├── Modal.jsx / .css   # Accessible modal with backdrop blur & Escape key listener
    │   │   ├── ConfirmDialog.jsx  # Confirmation dialog for destructive actions
    │   │   ├── ToastContainer.jsx / Toast.css # Floating notification stack
    │   │   ├── StatusBadge.jsx    # Semantic status indicator pills
    │   │   ├── PriorityBadge.jsx  # High/Med/Low priority badges
    │   │   ├── StatCard.jsx       # Interactive KPI metric cards
    │   │   ├── Pagination.jsx     # Controlled pagination controls
    │   │   ├── SkeletonLoader.jsx # Shimmer placeholder loaders for async states
    │   │   ├── EmptyState.jsx     # Reusable no-results feedback box
    │   │   └── ScrollToTop.jsx    # Smooth route transition scroll reset
    │   └── complaints/
    │       ├── ComplaintTimeline.jsx # 4-Stage visual resolution stepper
    │       └── QuickViewModal.jsx    # Instant detail inspection popup with Copy ID
    └── pages/
        ├── Home.jsx / .css        # Split hero, live campus pulse, category explorer, workflow
        ├── StudentDashboard.jsx / .css # Personalized student command center, My Reports, announcements
        ├── Complaints.jsx / .css  # Smart Complaint Explorer (search, filter chips, sort, grid/list)
        ├── ComplaintDetails.jsx / .css # Dynamic tracking page (/complaints/:id) with timeline & related issues
        ├── ReportIssue.jsx / .css # 3-step validated grievance submission wizard
        ├── AdminDashboard.jsx / .css # Admin operations center, workload bars, table, CSV export
        ├── CampusMap.jsx / .css   # Interactive campus building health inspector & live weather advisory
        ├── Profile.jsx            # Student/Admin profile details & personal submission list
        ├── Settings.jsx           # Theme switcher (Light/Dark), layout density, reset demo data
        ├── Login.jsx              # Demo sign-in with quick one-click student/admin fills
        ├── Register.jsx           # Student registration form with validation
        ├── About.jsx              # Project background, mission, and syllabus demonstration
        └── NotFound.jsx           # 404 error page with navigation links
```

---

## 🗺️ Syllabus Demonstration Mapping Table (Lectures 1–72)

Every major lecture module from the **Chitkara University Front End Engineering-II** syllabus is demonstrably implemented:

| Lecture Range | Curriculum Concept | Concrete Feature in UniFix 2.0 | Source Implementation |
| :--- | :--- | :--- | :--- |
| **Lectures 1–6** | HTML5 Semantic Architecture, CSS3 Box Model, Flexbox & Grid | Responsive Navbar, split Hero section, multi-column dashboard layouts, accessible semantic markup (`<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) | `src/index.css`, `src/pages/Home.jsx`, `src/components/Footer.jsx` |
| **Lectures 7–12** | JavaScript Fundamentals, Objects, Arrays, Array Methods | Transformation of complaints via `.filter()`, `.map()`, `.reduce()`, `.slice()`, `.sort()`; calculation of resolution percentages and department counts | `src/context/ComplaintContext.jsx`, `src/pages/Complaints.jsx` |
| **Lectures 13–18** | ES6+, Modules, Promises, Async/Await, Web Storage | Centralized fetch client, mock async latency promises, JSON serialization/deserialization with `localStorage` fallback | `src/services/api.js`, `src/services/complaintService.js`, `src/hooks/useLocalStorage.js` |
| **Lectures 19–24** | React Setup, JSX, Controlled Forms, Props | Controlled inputs in registration and login, component prop passing, reusable badges and buttons | `src/pages/Login.jsx`, `src/pages/Register.jsx`, `src/components/common/PriorityBadge.jsx` |
| **Lectures 25–30** | Component Architecture, State Rendering, Lists & Keys | Dynamic rendering of complaint cards with stable unique `id` keys, conditional rendering of status badges and modal popups | `src/components/ComplaintCard.jsx`, `src/pages/Complaints.jsx` |
| **Lectures 31–36** | Advanced React Hooks: `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` | Multi-field search debounce, search field auto-focus with `useRef`, memoized statistics with `useMemo`, stable handler references with `useCallback` | `src/hooks/useDebounce.js`, `src/pages/Complaints.jsx`, `src/context/ComplaintContext.jsx` |
| **Lectures 37–42** | Routing with React Router, Dynamic Routes, Nested Layouts | URL-based routing (`/`, `/dashboard`, `/complaints`, `/complaints/:id`, `/report`, `/admin`, `/facilities`), breadcrumbs, and 404 fallback | `src/App.jsx`, `src/pages/ComplaintDetails.jsx`, `src/pages/NotFound.jsx` |
| **Lectures 43–48** | Navigation Layouts & Multi-Page SPA Architecture | Shared persistent `MainLayout` with `<Outlet />`, active `NavLink` styling, mobile responsive drawer navigation | `src/App.jsx`, `src/components/Navbar.jsx` |
| **Lectures 49–54** | Context API & State Architecture (Global vs Local State) | `ComplaintContext`, `AuthContext`, and `ToastContext` providing application-wide state synchronization without prop drilling | `src/context/ComplaintContext.jsx`, `src/context/AuthContext.jsx`, `src/context/ToastContext.jsx` |
| **Lectures 55–60** | Form Handling, Validation Strategies, Reusable Inputs | 3-Step grievance reporting wizard with inline validation, character count limits, photo upload preview, and duplicate submission prevention | `src/pages/ReportIssue.jsx`, `src/pages/Register.jsx` |
| **Lectures 61–66** | Interactive UI: Modals, Tabs, Dropdowns, Toast Notifications | Accessible `Modal` with Escape key trap, destructive action `ConfirmDialog`, floating `ToastContainer`, grid/list toggles | `src/components/common/Modal.jsx`, `src/components/common/ConfirmDialog.jsx`, `src/components/complaints/QuickViewModal.jsx` |
| **Lectures 67–72** | REST APIs, Third-Party Integration, Debounce, Pagination, CRUD | Consuming Open-Meteo REST API (Chitkara coordinates) with `useFetch` / `AbortController`, debounced search, complete CRUD operations, client-side pagination | `src/services/campusWeatherService.js`, `src/pages/CampusMap.jsx`, `src/components/common/Pagination.jsx` |

---

## 🛠️ Technology Stack

- **Core Library:** React 18.3.1 (Functional Components, Hooks)
- **Tooling & Bundler:** Vite 5.3.4
- **Routing:** React Router DOM (v7/v6 compatible)
- **Styling:** Vanilla CSS3 with Modern Design Tokens, CSS Variables, Flexbox, and CSS Grid (Zero bulky CSS framework dependencies)
- **Icons:** Modern SVG & Lucide React
- **Data Persistence:** Browser LocalStorage + Mock REST Service Layer
- **Third-Party REST API:** Open-Meteo Public Weather & Telemetry API (`https://api.open-meteo.com`)

---

## 💻 Installation & Local Execution

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn

### Steps to Run

1. **Clone or Extract Project:**
   ```bash
   cd UniiFix
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   The application will start immediately, typically at `http://localhost:5174/` or `http://localhost:5173/`.

4. **Build for Production:**
   ```bash
   npm run build
   ```

5. **Preview Production Build:**
   ```bash
   npm run preview
   ```

---

## 🔑 Demonstration Personas & Credentials

The platform features a multi-persona demonstration authentication model:

| Persona | Name | Email | Role | Features Accessible |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | Aarav Sharma | `aarav.sharma@chitkara.edu.in` | `student` | Personal Command Center, My Reports, lodge grievances, live upvoting |
| **Administrator** | Dr. Sandeep Chauhan | `admin@chitkara.edu.in` | `admin` | Operations Center, department assignment, status updates, deletion, CSV export |

> **Quick Persona Switch:** Click the **"Switch to Admin / Student Mode ⇄"** button located in the top university context bar or profile card at any time to instantly toggle roles.

---

## 🎓 Viva Preparation & Defense Guide

### 1. Why use React Context API instead of prop drilling?
> *"In Evaluation I, complaint data had to be passed down through App.jsx to Home, Complaints, and Admin. In UniFix 2.0, we introduced `ComplaintContext`, `AuthContext`, and `ToastContext`. This eliminates prop drilling, allows deeply nested components (like `ComplaintCard` or `QuickViewModal`) to dispatch actions like upvoting or status updates directly, and guarantees all pages display identical, synchronized data."*

### 2. How does the search debouncing work?
> *"In `src/hooks/useDebounce.js`, we wrap the user's keystroke input with a `setTimeout` timer (default 250–350ms). Each time a new character is typed before the timeout expires, the `useEffect` cleanup function calls `clearTimeout`. This prevents the application from executing heavy filtering calculations on every single keystroke, significantly improving frontend performance."*

### 3. How is REST API consumption demonstrated?
> *"We implemented a dual-layer REST architecture: First, `src/services/complaintService.js` models standard REST operations (GET, POST, PATCH, DELETE) with simulated network latency to demonstrate async loading states, retry, and optimistic updates. Second, `src/pages/CampusMap.jsx` directly consumes the public Open-Meteo REST API (`https://api.open-meteo.com`) using live coordinates for Chitkara University (30.516°N, 76.659°E). It utilizes an `AbortController` in `useEffect` to abort stale requests, displays `SkeletonLoader` shimmering placeholders during fetch, and automatically calculates campus facility hazard advisories based on rainfall and temperature."*

### 4. How does the 4-stage resolution timeline work?
> *"Each complaint object contains a `timeline` array of event objects: `{ status, timestamp, note, actor }`. When an administrator updates a ticket's status in `AdminDashboard`, `complaintService.updateStatus()` appends an immutable audit entry with the current date/time and actor name. The `ComplaintTimeline` component renders both a visual 4-step progress line and an audit event log."*

### 5. How are accessible dialogs handled?
> *"The `Modal` and `ConfirmDialog` components use `role='dialog'`, `aria-modal='true'`, and `aria-labelledby`. They attach a `keydown` event listener for the `Escape` key in a `useEffect` hook with proper cleanup, lock body scrolling (`document.body.style.overflow = 'hidden'`), and provide accessible close buttons."*

---

## 🧪 Comprehensive Testing Checklist

- [x] **Page Load & Compilation:** `npm run build` generates clean production assets in `< 5s` without errors.
- [x] **URL-Based Routing:** Direct navigation to `/`, `/dashboard`, `/complaints`, `/report`, `/admin`, `/discover`, `/profile`, `/settings`, and invalid URLs (`/404`) works reliably.
- [x] **Search & Debounce:** Typing in the complaint explorer filters across title, description, location, student name, and ticket ID smoothly.
- [x] **Multi-Axis Filters:** Status chips, Category chips, and Priority chips can be combined simultaneously and cleared via "Reset all filters".
- [x] **Live Upvoting:** Upvoting increments the count immediately, highlights the button, tracks the user's vote, and updates both the public feed and dashboard.
- [x] **Grievance Submission:** 3-step reporting form validates fields, shows character counts, accepts optional photos, adds the record to state, and displays a success card with generated `#UNIFIX-xxxx` ID.
- [x] **Administrative Management:** Admin can re-assign departments, change statuses, delete complaints via `ConfirmDialog`, and export the entire table to CSV.
- [x] **Third-Party REST API:** Discover page fetches live TV shows from TVMaze, displays rating badges and poster images, and opens full synopsis modals.
- [x] **Theme & Settings:** Theme toggling switches between Light and Night Dark modes by modifying `data-theme` on the root DOM element and persists in `localStorage`.
- [x] **Mobile Responsiveness:** Layouts adapt cleanly across mobile (360px–390px), tablet (768px), and desktop (1200px) viewports with responsive drawer navigation.

---

**UniFix 2.0 • Chitkara University Campus Operations Platform**  
*Reported. Tracked. Resolved.*
