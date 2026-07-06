import React from "react";
import Dashboard from "./pages/Dashboard";

/**
 * App
 * ---
 * Kept intentionally thin: this is a single-page MVP, so App just renders
 * the Dashboard page. A router can be introduced later (Scan History,
 * Reports, Settings from the Sidebar) without touching Dashboard's internals.
 */
export default function App() {
  return <Dashboard />;
}
