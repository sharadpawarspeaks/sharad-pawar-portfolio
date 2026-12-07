"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className = "" }: SectionDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative z-10 mx-auto max-w-5xl px-6 py-2 sm:px-8 ${className}`}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.94 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center"
      >
        {/* Left horizontal gold hairline */}
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d8ae5c]/35 to-[#e2b85a]/80" />

        {/* Centered circular star emblem */}
        <div className="relative mx-4 flex items-center justify-center sm:mx-5">
          {/* Soft warm-gold illumination around the emblem */}
          <div className="pointer-events-none absolute h-11 w-11 rounded-full bg-[radial-gradient(circle,rgba(226,184,90,0.28)_0%,rgba(216,174,92,0.07)_52%,transparent_76%)] blur-[2px]" />

          {/* Outer fine gold circle */}
          <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[#d8ae5c]/55 bg-[#060917]/95 shadow-[0_0_16px_rgba(226,184,90,0.22),inset_0_0_8px_rgba(226,184,90,0.12)]">
            {/* Inner understated hairline ring */}
            <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#fbe9b8]/20">
              {/* Tiny glowing four-point star */}
              <svg
                viewBox="0 0 24 24"
                className="h-3 w-3 text-[#fbe9b8] drop-shadow-[0_0_6px_rgba(251,233,184,0.9)]"
                fill="currentColor"
              >
                <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Right horizontal gold hairline */}
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d8ae5c]/35 to-[#e2b85a]/80" />
      </motion.div>
    </div>
  );
}
