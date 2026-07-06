import React, { useState, useCallback, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import StatusBar from "../components/StatusBar";
import ConfigPanel from "../components/ConfigPanel";
import TerminalPanel from "../components/TerminalPanel";
import ToastStack from "../components/ToastStack";
import { runSimulation, MOCK_MODE } from "../services/api";

/**
 * Dashboard
 * ---------
 * The single page of this MVP. Owns ALL state and passes narrow, specific
 * props down to presentational children — none of the child components
 * call the API or hold response state themselves.
 *
 * STATE STRUCTURE
 * ----------------
 *  - response          : last full backend payload (or null before first run)
 *                        { target_url, vuln_type, execution_payload, status, ai_analysis }
 *  - loading           : true while a scan request is in flight
 *  - error             : string | null — last request failure message
 *  - backendReachable  : boolean — drives the StatusBar indicator
 *  - toasts            : [{ id, type, message }] — transient notifications
 *
 * EVENT HANDLERS
 * --------------
 *  - handleRunScan({ target_url, vuln_type }): called by ConfigPanel's submit
 *    AND by the global Ctrl+Enter shortcut (via a ref so the shortcut always
 *    fires with the latest form values without re-registering the listener).
 *
 * API FLOW
 * --------
 *  ConfigPanel submit -> handleRunScan -> services/api.runSimulation()
 *    -> on success: setResponse(data), push success toast
 *    -> on failure: setError(message), push error toast, mark backend unreachable
 */

// Severity metadata per vuln_type — drives the neon accent color across the UI.
const VULN_META = {
  "Broken Access Control": { hex: "#3b82f6", severity: "Medium" },
  "SQL Injection": { hex: "#a855f7", severity: "High" },
  "Server-Side Request Forgery (SSRF)": { hex: "#ef4444", severity: "Critical" },
};

export default function Dashboard() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendReachable, setBackendReachable] = useState(true);
  const [toasts, setToasts] = useState([]);

  // Holds the latest ConfigPanel submit handler so the global keyboard
  // shortcut always triggers the current form values without re-binding.
  const lastSubmitRef = useRef(null);

  const pushToast = useCallback((type, message) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleRunScan = useCallback(
    async ({ target_url, vuln_type }) => {
      setLoading(true);
      setError(null);

      try {
        const data = await runSimulation({ target_url, vuln_type });
        setResponse(data);
        setBackendReachable(true);
        pushToast(
          data.status === "success" ? "success" : "error",
          data.status === "success"
            ? `Scan complete — finding confirmed on ${data.target_url}.`
            : `Scan complete — no confirmed finding on ${data.target_url}.`
        );
      } catch (err) {
        const message =
          err?.response?.data?.detail || err?.message || "Unexpected error contacting the backend.";
        setError(message);
        setBackendReachable(false);
        pushToast("error", message);
      } finally {
        setLoading(false);
      }
    },
    [pushToast]
  );

  // Keep the ref pointing at the latest handler.
  useEffect(() => {
    lastSubmitRef.current = handleRunScan;
  }, [handleRunScan]);

  // Global Ctrl+Enter shortcut — registered once, always calls the current handler via the ref.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        if (response && lastSubmitRef.current && !loading) {
          lastSubmitRef.current({ target_url: response.target_url, vuln_type: response.vuln_type });
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [response, loading]);

  useEffect(() => {
    if (MOCK_MODE) setBackendReachable(true);
  }, []);

  const scanState = loading ? "running" : response ? response.status : "idle";

  return (
    <div className="mc-ambient-bg flex min-h-screen gap-4 bg-mc-bg p-4 text-mc-text">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <StatusBar backendReachable={backendReachable} scanState={scanState} />

        {/* Mode indicator */}
        <div className="flex items-center justify-between">
          <h1 className="font-display text-lg font-bold text-mc-text">Scan Workspace</h1>
          <span className="rounded-full border border-mc-border-strong px-3 py-1 font-mono text-[11px] text-mc-text-faint">
            {MOCK_MODE ? "MOCK MODE" : "LIVE — FastAPI"}
          </span>
        </div>

        {error && (
          <div className="mc-glass flex items-start gap-3 rounded-xl border border-mc-fail/40 px-4 py-3 text-sm text-mc-fail animate-fadeUp">
            <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <div>
              <p className="font-semibold">Scan failed</p>
              <p className="text-mc-fail/80">{error}</p>
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-4 lg:flex-row">
          <div className="lg:w-80 lg:shrink-0">
            <ConfigPanel onRunScan={handleRunScan} loading={loading} vulnMeta={VULN_META} />
          </div>
          <TerminalPanel
            executionPayload={response?.execution_payload}
            status={response?.status}
            aiAnalysis={response?.ai_analysis}
            loading={loading}
          />
        </div>
      </div>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
