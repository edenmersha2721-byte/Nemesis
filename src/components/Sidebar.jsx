import React from "react";

/**
 * Sidebar
 * -------
 * Left-hand navigation for Mission Control. Only "Dashboard" is a live route
 * in this MVP — the rest are shown as part of the SOC shell (future scope)
 * so the UI reads as a real console, not a single lonely screen.
 */
const NAV_ITEMS = [
  { label: "Dashboard", active: true, icon: <IconGrid /> },
  { label: "Scan History", active: false, icon: <IconClock /> },
  { label: "Reports", active: false, icon: <IconDoc /> },
  { label: "Settings", active: false, icon: <IconGear /> },
];

export default function Sidebar() {
  return (
    <aside className="mc-glass hidden w-60 shrink-0 flex-col rounded-2xl p-4 lg:flex">
      {/* Brand mark */}
      <div className="flex items-center gap-2.5 px-2 pb-6 pt-1">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-mc-blue/40 bg-mc-blue/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-mc-blue" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="font-display text-sm font-bold leading-tight text-mc-text">Nemesis</p>
          <p className="text-[10px] leading-tight text-mc-text-faint">Mission Control</p>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            disabled={!item.active}
            title={item.active ? undefined : "Coming soon"}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
              item.active
                ? "bg-mc-blue/10 text-mc-text border border-mc-blue/30"
                : "text-mc-text-faint hover:bg-white/5 cursor-not-allowed"
            }`}
          >
            <span className={item.active ? "text-mc-blue" : "text-mc-text-faint"}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer badge */}
      <div className="rounded-xl border border-mc-border px-3 py-2.5">
        <p className="text-[10px] uppercase tracking-wide text-mc-text-faint">Environment</p>
        <p className="mt-0.5 font-mono text-xs text-mc-text-dim">simulation-only</p>
      </div>
    </aside>
  );
}

/* --- Inline icons (kept local, no icon-library dependency) --- */
function IconGrid() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconDoc() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path d="M6 3.5h8l4 4v13a1 1 0 01-1 1H6a1 1 0 01-1-1v-16a1 1 0 011-1z" strokeLinejoin="round" />
      <path d="M14 3.5V8h4" strokeLinejoin="round" />
    </svg>
  );
}
function IconGear() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 13a7.9 7.9 0 000-2l2-1.5-2-3.4-2.4.6a8 8 0 00-1.7-1L15 3h-4l-.3 2.7a8 8 0 00-1.7 1l-2.4-.6-2 3.4L6.6 11a7.9 7.9 0 000 2l-2 1.5 2 3.4 2.4-.6a8 8 0 001.7 1L11 21h4l.3-2.7a8 8 0 001.7-1l2.4.6 2-3.4-2-1.5z" strokeLinejoin="round" />
    </svg>
  );
}
