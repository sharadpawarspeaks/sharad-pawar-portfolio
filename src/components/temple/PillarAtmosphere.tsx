"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PillarAtmosphereProps {
  activePillar: number; // -1 = hero, 0..3 = pillars, 4 = climax
}

export function PillarAtmosphere({ activePillar }: PillarAtmosphereProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {activePillar === 0 && (
          <motion.div
            key="ml-atmo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {/* Machine Learning: golden equations & neural arc */}
            <div className="absolute right-[10%] top-[22%] hidden font-mono text-xs tracking-wider text-[#e2b85a]/55 lg:block">
              <div className="mb-2">ŷ = σ(W · x + b)</div>
              <div className="ml-8">θ ← θ − α ∇J(θ)</div>
            </div>
            <svg
              viewBox="0 0 400 220"
              className="absolute right-[12%] bottom-[22%] hidden h-44 w-72 opacity-40 lg:block"
            >
              <line x1="40" y1="60" x2="180" y2="110" stroke="#e2b85a" strokeWidth="1" />
              <line x1="40" y1="160" x2="180" y2="110" stroke="#e2b85a" strokeWidth="1" />
              <line x1="180" y1="110" x2="340" y2="90" stroke="#fbe9b8" strokeWidth="1.2" />
              <circle cx="40" cy="60" r="5" fill="#e2b85a" />
              <circle cx="40" cy="160" r="5" fill="#e2b85a" />
              <circle cx="180" cy="110" r="7" fill="#fbe9b8" />
              <circle cx="340" cy="90" r="6" fill="#e2b85a" />
            </svg>
          </motion.div>
        )}

        {activePillar === 1 && (
          <motion.div
            key="genai-atmo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {/* Generative AI: purple-blue energy wash & neural constellation */}
            <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.22),rgba(56,189,248,0.12),transparent)] blur-2xl" />
            <div className="absolute right-[14%] top-[24%] hidden font-mono text-xs text-[#a9b8ff]/60 lg:block">
              <div>Attention(Q, K, V) · RAG Context</div>
            </div>
          </motion.div>
        )}

        {activePillar === 2 && (
          <motion.div
            key="cv-atmo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {/* Computer Vision: golden scanning reticle & detection box on left side */}
            <div className="absolute left-[10%] top-[24%] hidden h-48 w-64 border border-dashed border-[#e2b85a]/35 lg:block">
              <span className="absolute -left-1 -top-1 h-3 w-3 border-l-2 border-t-2 border-[#e2b85a]" />
              <span className="absolute -right-1 -top-1 h-3 w-3 border-r-2 border-t-2 border-[#e2b85a]" />
              <span className="absolute -bottom-1 -left-1 h-3 w-3 border-b-2 border-l-2 border-[#e2b85a]" />
              <span className="absolute -bottom-1 -right-1 h-3 w-3 border-b-2 border-r-2 border-[#e2b85a]" />
              <span className="absolute left-2 top-2 rounded bg-[#05070f]/80 px-2 py-0.5 font-mono text-[10px] text-[#fbe9b8]">
                VISION // DETECT
              </span>
            </div>
          </motion.div>
        )}

        {activePillar === 3 && (
          <motion.div
            key="ds-atmo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {/* Data Science: floating distribution wave & chart bars on left side */}
            <svg
              viewBox="0 0 320 140"
              className="absolute left-[10%] bottom-[24%] hidden h-32 w-64 opacity-45 lg:block"
            >
              <path
                d="M 10 120 Q 75 115, 110 70 T 170 28 T 230 78 T 310 120"
                fill="none"
                stroke="#e2b85a"
                strokeWidth="2"
              />
              <rect x="40" y="92" width="14" height="28" fill="#a9b8ff" opacity="0.5" />
              <rect x="70" y="72" width="14" height="48" fill="#e2b85a" opacity="0.55" />
              <rect x="100" y="48" width="14" height="72" fill="#fbe9b8" opacity="0.6" />
              <rect x="130" y="64" width="14" height="56" fill="#d9644a" opacity="0.55" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
