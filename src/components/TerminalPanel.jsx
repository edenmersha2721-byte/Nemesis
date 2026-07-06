import React, { useEffect, useRef } from "react";
import { useTypewriter } from "../hooks/useTypewriter";

/**
 * TerminalPanel
 * -------------
 * Two independent, side-by-side streams:
 *   LEFT  — System Execution: execution_payload + status (from the Go Validator)
 *   RIGHT — AI Analysis: ai_analysis only (from the RAG-augmented agent)
 *
 * These are deliberately never merged into one feed — mixing system output
 * with AI reasoning would make it impossible to tell "what happened" from
 * "why the agent thinks it happened".
 *
 * Props:
 *  - executionPayload: string | null
 *  - status: "success" | "failed" | null
 *  - aiAnalysis: string | null
 *  - loading: boolean
 */
export default function TerminalPanel({ executionPayload, status, aiAnalysis, loading }) {
  return (
    <section className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
      <StreamColumn
        title="System Execution"
        subtitle="execution_payload · status"
        dotColor="bg-mc-blue"
        text={executionPayload}
        loading={loading}
        emptyHint="awaiting scan... execution results will stream here."
        footer={<StatusBadge status={status} loading={loading} />}
      />
      <StreamColumn
        title="AI Analysis"
        subtitle="ai_analysis"
        dotColor="bg-[#3ef07c]"
        textColorClass="text-[#3ef07c]"
        text={aiAnalysis}
        loading={loading}
        emptyHint="awaiting scan... agent reasoning will stream here."
      />
    </section>
  );
}

function StreamColumn({
  title,
  subtitle,
  dotColor,
  text,
  loading,
  emptyHint,
  footer,
  textColorClass = "text-mc-text",
}) {
  const scrollRef = useRef(null);
  const { visibleText, isTyping } = useTypewriter(text, 6);

  // Auto-scroll to bottom as the typewriter reveals more text.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleText]);

  return (
    <div className="mc-glass flex flex-col overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-mc-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
          <div>
            <p className="font-display text-xs font-semibold text-mc-text">{title}</p>
            <p className="font-mono text-[10px] text-mc-text-faint">{subtitle}</p>
          </div>
        </div>
        {footer}
      </div>

      <div
        ref={scrollRef}
        className="h-72 overflow-y-auto bg-black/40 px-4 py-3 font-mono text-[13px] leading-relaxed sm:h-80"
      >
        {!text && !loading && <p className="text-mc-text-faint">{emptyHint}</p>}

        {text && (
          <pre className={`whitespace-pre-wrap break-words ${textColorClass}`}>
            {visibleText}
            {isTyping && <span className="ml-0.5 inline-block h-3.5 w-2 animate-blink bg-current align-middle" />}
          </pre>
        )}

        {loading && !text && (
          <div className="flex items-center gap-2 text-mc-text-faint">
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-current" />
            streaming...
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status, loading }) {
  if (loading || !status) return null;
  const isSuccess = status === "success";
  return (
    <span
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide ${
        isSuccess
          ? "border-mc-success/40 bg-mc-success/10 text-mc-success"
          : "border-mc-fail/40 bg-mc-fail/10 text-mc-fail"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isSuccess ? "bg-mc-success animate-pulseDot" : "bg-mc-fail"}`} />
      {status}
    </span>
  );
}
