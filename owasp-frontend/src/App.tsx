// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import StartScan from "./pages/StartScan";
import ScanResults from "./pages/ScanResults";

import { FiSearch } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

/* --------------------------
   Page Title Auto Generator
--------------------------- */
const getPageTitle = (path: string) => {
  switch (path) {
    case "/":
      return "Dashboard";
    case "/start-scan":
      return "Start New Scan";
    case "/scan-results":
      return "Scan Results";
    default:
      return "OWASP Scanner";
  }
};

/* --------------------------
   Page Container (animated)
--------------------------- */
const PageContainer: React.FC = () => {
  const loc = useLocation();
  const title = getPageTitle(loc.pathname);

  return (
    <div className="flex-1 p-6 overflow-auto relative">
      {/* Topbar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex items-center justify-between mb-8"
      >
        {/* Left: Title + small subtitle */}
        <div>
          <div className="flex items-baseline gap-4">
            <h1 className="text-3xl font-extrabold tracking-tight">
              {title}
            </h1>

            {/* small subtitle / contextual info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="text-sm text-[var(--muted)]"
            >
              Security · Observability
            </motion.div>
          </div>

          {/* optional breadcrumb / small description */}
          <div className="mt-2 text-sm text-[var(--muted-2)]">
            {title === "Dashboard" ? "Overview of recent scans & vulnerabilities" : ""}
            {title === "Start New Scan" ? "Kick off a new scan and monitor progress" : ""}
            {title === "Scan Results" ? "Review findings and triage issues" : ""}
          </div>
        </div>

        {/* Right: Controls */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="flex items-center gap-4"
        >
          {/* SEARCH */}
          <div className="relative" role="search" aria-label="Search scans">
            <input
              aria-label="Search scans"
              placeholder="Search scans, URLs, IDs..."
              className="input pr-10"
              style={{ width: 360 }}
            />
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
          </div>

          {/* QUICK ACTION: Start Scan */}
          <button
            onClick={() => {
              // small client side navigation to start-scan
              const href = "/start-scan";
              if (window.location.pathname !== href) window.location.href = href;
            }}
            className="btn btn-primary"
            title="Start quick scan"
          >
            Start Scan
          </button>

          {/* Version badge */}
          <div className="panel px-3 py-2 rounded-lg font-semibold text-sm">
            v1.0
          </div>
        </motion.div>
      </motion.div>

      {/* Page Transition Animation + content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={loc.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.32 }}
          className="min-h-[80vh]"
        >
          <Routes location={loc}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/start-scan" element={<StartScan />} />
            <Route path="/scan-results" element={<ScanResults />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* --------------------------
   App Layout
--------------------------- */
export default function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-transparent">
        <Sidebar />
        <PageContainer />
      </div>
    </Router>
  );
}
