"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { JOURNEY_MILESTONES, type JourneyMilestone } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ROMAN_STEPS = ["I", "II", "III", "IV", "V", "VI"];

const CATEGORY_PILLS: Record<JourneyMilestone["category"], string> = {
  Academic: "border-[#f6de9e]/55 text-[#fbe9b8] bg-[#e2b85a]/15",
  Foundation: "border-[#d9644a]/40 text-[#efe6d6] bg-[#d9644a]/10",
  AI: "border-[#a9b8ff]/40 text-[#efe6d6] bg-[#a9b8ff]/10",
  Builds: "border-[#d8ae5c]/40 text-[#fbe9b8] bg-[#e2b85a]/10",
  Hackathons: "border-[#f6de9e]/55 text-[#fbe9b8] bg-[#e2b85a]/20",
  Emerging: "border-[#9fb07a]/40 text-[#efe6d6] bg-[#9fb07a]/10",
};

export function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const spine = spineRef.current;
    if (!section || !spine) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spine.style.transform = "scaleY(1)";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "bottom 80%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-journey-card]").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 34,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="VII"
          eyebrow="Experience & Journey"
          title="THE ENGINEERING CHRONICLE."
          emphasisWord="CHRONICLE."
          subtitle="A progressive journey from C/C++ fundamentals to full-stack platforms, AI exploration, open science, and hackathon victories."
        />

        <div className="relative mt-16">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-[1px] bg-[#d8ae5c]/20 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-driven golden progress spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-[2px] origin-top bg-gradient-to-b from-[#c99a3b] via-[#fbe9b8] to-[#e2b85a] shadow-[0_0_14px_rgba(226,184,90,0.75)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isTopMilestone = milestone.category === "Hackathons" || milestone.category === "Academic";

              return (
                <div
                  key={milestone.id}
                  data-journey-card
                  className="relative grid items-center gap-6 pl-16 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Circular Roman-numeral Medallion matching TechFiesta .hs-tm */}
                  <div
                    className={`absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-full border font-display text-sm font-semibold shadow-[0_0_0_8px_#05070f] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${
                      isTopMilestone
                        ? "border-[#f6de9e] bg-[radial-gradient(circle_at_35%_30%,#fbe9b8,#c99a3b_60%,#7a5420)] text-[#1d140a] shadow-[0_0_0_8px_#05070f,0_0_32px_-2px_rgba(226,184,90,0.75)]"
                        : "border-[#d8ae5c]/55 bg-[#05070f] text-[#c9a55c]"
                    }`}
                  >
                    {ROMAN_STEPS[idx] ?? idx + 1}
                  </div>

                  {/* Card positioned left/right on desktop */}
                  <article
                    className={`glass-panel rounded-3xl p-6 transition-all duration-300 hover:border-[#e2b85a]/55 sm:p-7 ${
                      isEven ? "md:col-start-1 md:mr-8" : "md:col-start-2 md:ml-8"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#c9a55c]">
                        {milestone.phase} · {milestone.label}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono text-[11px] ${CATEGORY_PILLS[milestone.category]}`}
                      >
                        {milestone.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#efe6d6] sm:text-3xl">
                      {milestone.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#efe6d6]/75 sm:text-base">
                      {milestone.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#efe6d6]/10 pt-4">
                      {milestone.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs text-[#efe6d6]/90 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e2b85a]"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
