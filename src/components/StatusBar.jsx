import React, { useEffect, useState } from "react";

/**
 * StatusBar
 * ---------
 * Top status bar — shows backend connectivity, the current scan phase,
 * and a live clock so the console feels "alive" even when idle.
 *
 * Props:
 *  - backendReachable: boolean
 *  - scanState: "idle" | "running" | "success" | "failed"
 */
export default function StatusBar({ backendReachable, scanState }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const scanLabel = {
    idle: { text: "Idle", color: "text-mc-text-faint", dot: "bg-mc-text-faint" },
    running: { text: "Scan Running", color: "text-mc-pending", dot: "bg-mc-pending" },
    success: { text: "Last Scan: Success", color: "text-mc-success", dot: "bg-mc-success" },
    failed: { text: "Last Scan: Failed", color: "text-mc-fail", dot: "bg-mc-fail" },
  }[scanState];

  return (
    <div className="mc-glass flex items-center justify-between rounded-2xl px-5 py-3">
      <div className="flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${scanLabel.dot} ${scanState === "running" ? "animate-pulseDot" : ""}`} />
        <span className={`text-xs font-medium ${scanLabel.color}`}>{scanLabel.text}</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-xs text-mc-text-faint sm:inline">
          {now.toLocaleTimeString()}
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              backendReachable ? "bg-mc-success animate-pulseDot" : "bg-mc-fail"
            }`}
          />
          <span className="font-mono text-xs text-mc-text-dim">
            Backend {backendReachable ? "Connected" : "Disconnected"}
          </span>
        </div>
      </div>
    </div>
  );
}
