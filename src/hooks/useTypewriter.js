import { useState, useEffect, useRef } from "react";

/**
 * useTypewriter(text, speed)
 * --------------------------
 * Reveals `text` one character at a time, resetting whenever `text` changes
 * (e.g. a new scan result comes in). Returns the currently-visible substring
 * and whether the reveal is still in progress.
 *
 * speed: ms per tick (a few characters are revealed per tick).
 */
export function useTypewriter(text, speed = 8) {
  const [visibleCount, setVisibleCount] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    setVisibleCount(0);
    clearInterval(intervalRef.current);

    if (!text) return undefined;

    intervalRef.current = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= text.length) {
          clearInterval(intervalRef.current);
          return prev;
        }
        // Reveal a few characters per tick so long payloads don't crawl.
        return Math.min(prev + 3, text.length);
      });
    }, speed);

    return () => clearInterval(intervalRef.current);
  }, [text, speed]);

  return {
    visibleText: text ? text.slice(0, visibleCount) : "",
    isTyping: Boolean(text) && visibleCount < text.length,
  };
}
