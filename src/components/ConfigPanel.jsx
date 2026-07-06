import React, { useState } from "react";

/**
 * ConfigPanel
 * -----------
 * The scan setup form. Collects `target_url` and `vuln_type` (the only two
 * fields the backend contract requires as input) and calls onRunScan when
 * the user submits — either by clicking "Run Scan" or via Ctrl+Enter
 * (the keyboard shortcut is wired up one level higher, in Dashboard.jsx,
 * since it needs to work even when focus isn't inside this form).
 *
 * Props:
 *  - onRunScan({ target_url, vuln_type })
 *  - loading: boolean
 *  - vulnMeta: { [vuln_type]: { hex, severity } } — drives the severity color
 */
export const VULN_TYPES = [
  "Broken Access Control",
  "SQL Injection",
  "Server-Side Request Forgery (SSRF)",
];

export default function ConfigPanel({ onRunScan, loading, vulnMeta }) {
  const [targetUrl, setTargetUrl] = useState("https://staging.example-app.com");
  const [vulnType, setVulnType] = useState(VULN_TYPES[0]);
  const [touched, setTouched] = useState(false);

  const isValidUrl = (() => {
    try {
      const u = new URL(targetUrl);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  })();

  const meta = vulnMeta[vulnType];

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isValidUrl || loading) return;
    onRunScan({ target_url: targetUrl.trim(), vuln_type: vulnType });
  };

  return (
    <section className="mc-glass rounded-2xl p-5 animate-fadeUp">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-sm font-semibold text-mc-text">Scan Configuration</h2>
          <p className="text-xs text-mc-text-faint">Define the target and vulnerability class to simulate.</p>
        </div>
        <kbd className="hidden rounded-md border border-mc-border-strong px-2 py-1 font-mono text-[10px] text-mc-text-faint sm:block">
          Ctrl + Enter
        </kbd>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* target_url */}
        <div>
          <label htmlFor="target-url" className="mb-1.5 block text-xs font-medium text-mc-text-dim">
            target_url
          </label>
          <input
            id="target-url"
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="https://target-app.com"
            disabled={loading}
            className={`w-full rounded-xl border bg-black/30 px-4 py-2.5 font-mono text-sm text-mc-text placeholder:text-mc-text-faint outline-none transition focus:ring-2 disabled:opacity-50 ${
              touched && !isValidUrl
                ? "border-mc-fail/50 focus:ring-mc-fail/25"
                : "border-mc-border-strong focus:border-mc-blue/50 focus:ring-mc-blue/20"
            }`}
          />
          {touched && !isValidUrl && (
            <p className="mt-1.5 text-xs text-mc-fail">Enter a full URL, including http:// or https://.</p>
          )}
        </div>

        {/* vuln_type */}
        <div>
          <label htmlFor="vuln-type" className="mb-1.5 block text-xs font-medium text-mc-text-dim">
            vuln_type
          </label>
          <div className="relative">
            <select
              id="vuln-type"
              value={vulnType}
              onChange={(e) => setVulnType(e.target.value)}
              disabled={loading}
              className="w-full appearance-none rounded-xl border border-mc-border-strong bg-black/30 px-4 py-2.5 pr-10 font-mono text-sm text-mc-text outline-none transition focus:ring-2 disabled:opacity-50"
              style={{ borderColor: `${meta.hex}55` }}
            >
              {VULN_TYPES.map((v) => (
                <option key={v} value={v} className="bg-mc-panel-solid">
                  {v}
                </option>
              ))}
            </select>
            <span
              className="pointer-events-none absolute right-3.5 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b-2 border-r-2"
              style={{ borderColor: meta.hex }}
            />
          </div>
          {/* Severity chip — visual signal tied to the selected vuln class */}
          <div
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium"
            style={{ borderColor: `${meta.hex}55`, backgroundColor: `${meta.hex}1a`, color: meta.hex }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.hex }} />
            {meta.severity} severity class
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group mt-1 flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-display text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:bg-white/5 disabled:text-mc-text-faint"
          style={{
            backgroundColor: loading ? undefined : meta.hex,
            boxShadow: loading ? "none" : `0 0 20px -6px ${meta.hex}80`,
          }}
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Running Scan...
            </>
          ) : (
            <>
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Run Scan
            </>
          )}
        </button>
      </form>
    </section>
  );
}
