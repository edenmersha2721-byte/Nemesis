import React, { useEffect } from "react";

/**
 * ToastStack
 * ----------
 * Renders a stack of toast notifications in the bottom-right corner.
 * No external library — plain state + timers, owned by the caller (Dashboard.jsx).
 *
 * Props:
 *  - toasts: [{ id, type: "success" | "error" | "info", message }]
 *  - onDismiss(id): removes a toast (called on timeout or manual close)
 */
export default function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function Toast({ toast, onDismiss }) {
  // Auto-dismiss after 4 seconds.
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const styles = {
    success: "border-mc-success/40 bg-mc-success/10 text-mc-success",
    error: "border-mc-fail/40 bg-mc-fail/10 text-mc-fail",
    info: "border-mc-blue/40 bg-mc-blue/10 text-mc-blue",
  }[toast.type || "info"];

  const icon = {
    success: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    ),
    error: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    ),
    info: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25h.008v.008h-.008v-.008zM12 6.75h.007v.007H12V6.75zm-.75 4.5h1.5v6h-1.5v-6z" />
    ),
  }[toast.type || "info"];

  return (
    <div
      className={`mc-glass pointer-events-auto flex items-start gap-2.5 rounded-xl border px-4 py-3 shadow-glass animate-slideIn ${styles}`}
    >
      <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        {icon}
      </svg>
      <p className="flex-1 text-sm text-mc-text">{toast.message}</p>
      <button
        onClick={() => onDismiss(toast.id)}
        className="text-mc-text-faint transition hover:text-mc-text"
        aria-label="Dismiss notification"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
