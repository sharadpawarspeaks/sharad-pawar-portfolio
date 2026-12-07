"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const duration = 850;
    let rafId = 0;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;

    if (prefersReduced) {
      rafId = requestAnimationFrame(() => {
        setProgress(100);
        setVisible(false);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        closeTimer = setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070f] px-6"
        >
          <div className="relative flex flex-col items-center gap-6 text-center">
            <div className="hairline-flank font-display text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d8ae5c]">
              Igniting The Craft
            </div>

            <div className="font-display text-3xl font-bold tracking-[0.06em] sm:text-5xl">
              <span className="text-gradient-ivory">SHARAD </span>
              <span className="text-gradient-gold">PAWAR.</span>
            </div>

            <div className="w-60 overflow-hidden rounded-full border border-[#d8ae5c]/30 bg-[#0b1226] p-[2px]">
              <div
                className="h-1 rounded-full bg-gradient-to-r from-[#c99a3b] via-[#fbe9b8] to-[#e2b85a] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="font-mono text-xs tabular-nums tracking-[0.22em] text-[#efe6d6]/70">
              GATHERING THE CODE · {String(progress).padStart(3, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
