"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import { AI_PILLARS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AiPillarsFlashcardsSection() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="ai-pillars-overview"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="I"
          eyebrow="The Four Pillars"
          title="Four pillars. Choose your intelligence."
          emphasisWord="Choose your intelligence."
          align="center"
          subtitle="Click any pillar card to flip its interactive AI flashcard and inspect the core principles behind my B.Tech AI & ML exploration."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AI_PILLARS.map((pillar, idx) => {
            const isFlipped = Boolean(flippedIds[pillar.id]);

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="h-full"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleCard(pillar.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCard(pillar.id);
                    }
                  }}
                  aria-pressed={isFlipped}
                  data-cursor="FLIP"
                  className="glass-panel group relative flex h-full min-h-[25rem] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/70"
                >
                  {/* Radial tinted top glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-35 transition-opacity duration-300 group-hover:opacity-65"
                    style={{
                      background: `radial-gradient(85% 70% at 50% 0%, ${pillar.accentHex}44, transparent 80%)`,
                    }}
                  />

                  {/* Giant Greek watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-20 select-none font-serif text-[8.5rem] leading-none text-[#efe6d6]/[0.04]"
                  >
                    {pillar.symbol}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full border font-serif text-sm font-bold transition-all ${
                            isFlipped
                              ? "border-[#f6de9e] bg-[radial-gradient(circle_at_35%_30%,#fbe9b8,#c99a3b_65%,#7a5420)] text-[#1d140a]"
                              : "border-[#d8ae5c]/40 bg-[#05070f] text-[#e2b85a]"
                          }`}
                        >
                          {pillar.symbol}
                        </span>
                        <span className="font-display text-[11px] tracking-[0.2em] text-[#d8ae5c]">
                          {pillar.roman} · {pillar.greekSub.split(" ")[0]}
                        </span>
                      </div>

                      <RotateCw
                        className={`h-4 w-4 text-[#d8ae5c]/75 transition-transform duration-300 ${
                          isFlipped ? "rotate-180 text-[#fbe9b8]" : "group-hover:rotate-45"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {!isFlipped ? (
                      <>
                        <h3 className="mt-5 font-serif text-2xl font-semibold text-[#efe6d6]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 font-serif text-sm italic text-[#e2b85a]">
                          {pillar.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#efe6d6]/75">
                          {pillar.description}
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b85a]">
                          Flashcard · {pillar.flashcardConcept}
                        </div>
                        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#fbe9b8]">
                          {pillar.title}
                        </h3>
                        <p className="mt-4 rounded-2xl border border-[#d8ae5c]/25 bg-[#05070f]/75 p-4 text-sm leading-relaxed text-[#efe6d6]/90">
                          {pillar.flashcardInsight}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="relative z-10 mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-[#efe6d6]/15 bg-[#05070f]/60 px-2.5 py-0.5 text-[11px] text-[#efe6d6]/80"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#efe6d6]/10 pt-3 font-mono text-[11px] text-[#e2b85a]">
                      <span>{isFlipped ? "Click to show overview" : "Click to flip flashcard"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
