/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Base surfaces
        "mc-bg": "#05060a",
        "mc-panel": "rgba(255,255,255,0.04)",
        "mc-panel-solid": "#0b0d14",
        "mc-border": "rgba(255,255,255,0.08)",
        "mc-border-strong": "rgba(255,255,255,0.14)",
        // Text
        "mc-text": "#e9edf6",
        "mc-text-dim": "#8b93a7",
        "mc-text-faint": "#565e72",
        // Severity / neon accent system — driven by vuln_type
        "mc-blue": { DEFAULT: "#3b82f6", dim: "rgba(59,130,246,0.12)" },
        "mc-purple": { DEFAULT: "#a855f7", dim: "rgba(168,85,247,0.12)" },
        "mc-red": { DEFAULT: "#ef4444", dim: "rgba(239,68,68,0.12)" },
        // Status
        "mc-success": "#22c55e",
        "mc-fail": "#ef4444",
        "mc-pending": "#eab308",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glass: "0 8px 32px -8px rgba(0,0,0,0.5)",
        "glow-blue": "0 0 24px -6px rgba(59,130,246,0.5)",
        "glow-purple": "0 0 24px -6px rgba(168,85,247,0.5)",
        "glow-red": "0 0 24px -6px rgba(239,68,68,0.5)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: 1, boxShadow: "0 0 0 0 rgba(34,197,94,0.5)" },
          "50%": { opacity: 0.6, boxShadow: "0 0 0 6px rgba(34,197,94,0)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: 0, transform: "translateX(16px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2s ease-in-out infinite",
        fadeUp: "fadeUp 0.3s ease-out",
        slideIn: "slideIn 0.25s ease-out",
        blink: "blink 1s step-start infinite",
      },
    },
  },
  plugins: [],
};
