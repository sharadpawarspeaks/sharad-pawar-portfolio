"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { AI_PILLARS, PROFILE, type AiPillar } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TempleBackdrop } from "./TempleBackdrop";
import { PillarAtmosphere } from "./PillarAtmosphere";

const PILLAR_PROGRESS_TARGETS = [0.22, 0.39, 0.56, 0.73];

function getActivePillarFromProgress(p: number): number {
  if (p < 0.12) return -1;
  if (p < 0.30) return 0;
  if (p < 0.47) return 1;
  if (p < 0.64) return 2;
  if (p < 0.82) return 3;
  return 4;
}

function FloatingPillarCard({
  pillar,
  onNext,
}: {
  pillar: AiPillar;
  onNext: () => void;
}) {
  const isRight = pillar.side === "right";

  return (
    <motion.article
      key={pillar.id}
      initial={{ opacity: 0, x: isRight ? 36 : -36, y: 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: isRight ? 24 : -24, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-auto relative w-full max-w-[26.5rem] rounded-2xl border border-[#efe6d6]/12 bg-[#060914]/90 p-6 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.96)] backdrop-blur-xl sm:p-7 ${
        isRight ? "lg:mr-14 lg:ml-auto" : "lg:ml-2 lg:mr-auto"
      }`}
    >
      <div
        aria-hidden="true"
        className="mb-5 h-[3px] w-11 rounded-full"
        style={{ backgroundColor: pillar.barColor }}
      />

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#efe6d6]/70">
          {pillar.pillarLabel}
        </span>
        <span className="font-display text-xs tracking-[0.2em] text-[#efe6d6]/55">
          {pillar.symbol} · {pillar.greekSub}
        </span>
      </div>

      <h2 className="mt-3 font-display text-3xl font-bold tracking-[0.04em] text-[#efe6d6] sm:text-4xl">
        {pillar.title}
      </h2>

      <p className="mt-1.5 font-serif text-lg italic text-[#e2b85a] sm:text-xl">
        {pillar.subtitle}
      </p>

      <p className="mt-5 border-t border-[#efe6d6]/12 pt-5 text-sm leading-relaxed text-[#efe6d6]/85 sm:text-[15px]">
        {pillar.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {pillar.topics.map((topic) => (
          <li
            key={topic}
            className="rounded-full border border-[#efe6d6]/18 bg-[#0b1226]/75 px-3 py-1 font-sans text-xs font-medium text-[#efe6d6]/90"
          >
            {topic}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <a
          href="#ai-pillars-overview"
          data-cursor="EXPLORE"
          className="btn-celestial-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wide"
        >
          <span>Explore {pillar.symbol} Flashcard</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#efe6d6]/80 transition-colors hover:text-[#fbe9b8]"
        >
          <span>{pillar.nextLabel}</span>
        </button>
      </div>
    </motion.article>
  );
}

export function TempleExperience() {
  const desktopSectionRef = useRef<HTMLElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activePillar, setActivePillar] = useState<number>(-1);
  const [heroOpacity, setHeroOpacity] = useState<number>(1);

  useEffect(() => {
    const section = desktopSectionRef.current;
    const stage = pinnedStageRef.current;
    if (!section || !stage) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: stage,
        pinSpacing: false,
        scrub: reducedMotion ? false : 0.7,
        onUpdate: (self) => {
          const p = self.progress;
          const nextIdx = getActivePillarFromProgress(p);
          const nextHeroOpacity = Math.max(0, Math.min(1, 1 - (p - 0.01) / 0.09));
          setScrollProgress(p);
          setHeroOpacity(nextHeroOpacity);
          setActivePillar((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });

      triggerRef.current = st;
      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const scrollToProgress = (targetProgress: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const scrollToPillar = (index: number) => {
    const targetProgress = PILLAR_PROGRESS_TARGETS[index];
    if (targetProgress !== undefined) {
      scrollToProgress(targetProgress);
    }
  };

  const handleNextFromPillar = (currentIndex: number) => {
    if (currentIndex < 3) {
      scrollToPillar(currentIndex + 1);
    } else {
      const projectsEl = document.getElementById("projects");
      projectsEl?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* DESKTOP PINNED TEMPLE & 4-PILLAR SCROLL STAGE */}
      <section
        id="hero"
        ref={desktopSectionRef}
        tabIndex={-1}
        className="relative hidden lg:block lg:h-[480vh]"
      >
        <div
          ref={pinnedStageRef}
          className="relative h-[100dvh] w-full overflow-hidden bg-[#05070f]"
        >
          {/* Custom Greek Temple Artwork Background with Scroll-Driven Camera Zoom & Embers */}
          <TempleBackdrop
            activePillar={activePillar}
            progress={scrollProgress}
          />

          {/* Pillar-specific atmospheric visual overlay */}
          <PillarAtmosphere activePillar={activePillar} />

          {/* Atmospheric vignette keeping celestial sky & colonnade luminous while ensuring hero & card legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_78%_68%_at_50%_54%,rgba(5,7,15,0.22)_0%,rgba(5,7,15,0.18)_52%,rgba(5,7,15,0.68)_100%),linear-gradient(180deg,rgba(5,7,15,0.45)_0%,rgba(5,7,15,0.04)_28%,rgba(5,7,15,0.28)_74%,rgba(5,7,15,0.88)_100%)]"
          />

          {/* Subtle directional dark backdrop behind the active floating flashcard */}
          <AnimatePresence>
            {activePillar >= 0 && activePillar <= 3 && (
              <motion.div
                key={`scrim-${AI_PILLARS[activePillar].side}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className={`pointer-events-none absolute inset-0 z-[3] ${
                  AI_PILLARS[activePillar].side === "right"
                    ? "bg-[linear-gradient(270deg,rgba(4,6,14,0.88)_0%,rgba(4,6,14,0.68)_34%,rgba(4,6,14,0.22)_60%,transparent_84%)]"
                    : "bg-[linear-gradient(90deg,rgba(4,6,14,0.88)_0%,rgba(4,6,14,0.68)_34%,rgba(4,6,14,0.22)_60%,transparent_84%)]"
                }`}
              />
            )}
          </AnimatePresence>

          {/* HERO OVERLAY (Floating cinematically over the celestial colonnade with soft radial depth) */}
          <div
            style={{
              opacity: heroOpacity,
              pointerEvents: heroOpacity > 0.25 ? "auto" : "none",
              transform: `translate3d(0, ${(1 - heroOpacity) * 24}px, 0)`,
            }}
            className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-8 text-center transition-transform duration-150"
          >
            <div className="mx-auto max-w-3xl rounded-3xl border border-[#d8ae5c]/18 bg-[radial-gradient(ellipse_at_center,rgba(5,7,15,0.78)_0%,rgba(5,7,15,0.52)_68%,rgba(5,7,15,0.28)_100%)] px-8 py-6 backdrop-blur-[6px] shadow-[0_20px_70px_rgba(0,0,0,0.65)]">
              <div className="hairline-flank mb-2 font-display text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d8ae5c]">
                {PROFILE.heroLabel}
              </div>

              <h1 className="font-display text-4xl font-bold leading-none tracking-[0.05em] xl:text-5xl">
                <span className="text-gradient-ivory">{PROFILE.firstName} </span>
                <span className="text-gradient-gold">{PROFILE.lastName}</span>
              </h1>

              <p className="mt-1.5 font-serif text-base font-medium italic tracking-[0.04em] text-[#fbe9b8] xl:text-lg">
                {PROFILE.academicIdentity}
              </p>

              <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-relaxed text-[#efe6d6]/85 xl:text-sm">
                &ldquo;{PROFILE.heroDescription}&rdquo;
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButton
                  onClick={() => scrollToPillar(0)}
                  cursorLabel="ENTER"
                  className="btn-celestial-gold rounded-full px-7 py-2.5 text-xs font-bold uppercase tracking-[0.12em]"
                >
                  <span className="inline-flex items-center gap-2">
                    EXPLORE MY WORLD
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </MagneticButton>

                <MagneticButton
                  href="#projects"
                  cursorLabel="PROJECTS"
                  className="rounded-full border border-[#efe6d6]/30 bg-[#070a17]/85 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#efe6d6] backdrop-blur-md transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
                >
                  <span className="inline-flex items-center gap-2">
                    VIEW MY PROJECTS
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </MagneticButton>
              </div>
            </div>

            <div className="mt-3.5 grid w-full max-w-2xl grid-cols-3 items-center divide-x divide-[#d8ae5c]/25 rounded-2xl border border-[#d8ae5c]/30 bg-[#070a17]/88 px-4 py-2.5 backdrop-blur-md">
              {PROFILE.heroBottomFacts.map((fact) => (
                <div key={fact.label} className="px-3 text-center">
                  <div className="font-mono text-[10px] tracking-[0.22em] text-[#d8ae5c]">
                    {fact.label}
                  </div>
                  <div className="mt-0.5 font-serif text-xs font-semibold text-[#efe6d6] xl:text-sm">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PINNED FLOATING PILLAR CARDS (Alternating Left I, II / Right III, IV) */}
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-7xl items-center px-8 pt-14">
            <AnimatePresence mode="wait">
              {activePillar >= 0 && activePillar <= 3 && (
                <FloatingPillarCard
                  key={AI_PILLARS[activePillar].id}
                  pillar={AI_PILLARS[activePillar]}
                  onNext={() => handleNextFromPillar(activePillar)}
                />
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT-SIDE VERTICAL GREEK SYMBOL NAVIGATION (α β γ δ) */}
          <AnimatePresence>
            {activePillar >= 0 && activePillar <= 3 && (
              <motion.nav
                aria-label="AI Pillars Navigation"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
                className="fixed right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-3"
              >
                {AI_PILLARS.map((pillar, idx) => {
                  const isActive = activePillar === idx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => scrollToPillar(idx)}
                      aria-label={`Jump to Pillar ${pillar.roman}: ${pillar.title}`}
                      aria-current={isActive ? "true" : "false"}
                      className="group flex items-center gap-2.5 focus:outline-none"
                    >
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-all ${
                          isActive
                            ? "border-[#e2b85a]/50 bg-[#070a17]/92 text-[#fbe9b8] opacity-100"
                            : "border-[#efe6d6]/15 bg-[#070a17]/80 text-[#efe6d6]/70 opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        {pillar.title}
                      </span>

                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border font-serif text-sm font-semibold transition-all ${
                          isActive
                            ? "border-[#f6de9e] bg-[radial-gradient(circle_at_35%_30%,#fbe9b8,#c99a3b_65%,#7a5420)] text-[#1d140a] shadow-[0_0_20px_rgba(226,184,90,0.65)]"
                            : "border-[#efe6d6]/25 bg-[#070a17]/80 text-[#efe6d6]/75 group-hover:border-[#e2b85a] group-hover:text-[#fbe9b8]"
                        }`}
                      >
                        {pillar.symbol}
                      </span>
                    </button>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* CLIMAX END OF TEMPLE SEQUENCE */}
          <AnimatePresence>
            {activePillar === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.5 }}
                className="pointer-events-auto absolute inset-x-0 bottom-12 z-20 mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-[#d8ae5c]/25 bg-[#05070f]/80 px-6 py-6 text-center backdrop-blur-md"
              >
                <div className="mb-2 inline-flex items-center gap-2 font-display text-xs tracking-[0.28em] text-[#e2b85a]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>INTELLIGENCE ENGINEERED WITH PURPOSE</span>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </div>

                <p className="font-serif text-4xl font-semibold text-[#efe6d6] sm:text-5xl">
                  Four pillars stand.{" "}
                  <em className="italic text-[#e2b85a]">
                    A universe of AI to build.
                  </em>
                </p>

                <div className="mt-5 flex items-center gap-3">
                  {AI_PILLARS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => scrollToPillar(idx)}
                      aria-label={`Return to ${p.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f6de9e]/50 bg-[radial-gradient(circle_at_35%_30%,#fbe9b8,#c99a3b_65%,#7a5420)] font-serif text-sm font-bold text-[#1d140a] transition-transform hover:scale-110"
                    >
                      {p.symbol}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#projects"
                    className="btn-celestial-gold rounded-full px-7 py-3 text-xs font-bold uppercase tracking-[0.12em]"
                  >
                    View Featured Projects →
                  </a>
                  <a
                    href="#ai-pillars-overview"
                    className="rounded-full border border-[#efe6d6]/30 bg-[#070a17]/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#efe6d6] hover:border-[#e2b85a]"
                  >
                    Interactive Flashcards ↓
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* MOBILE / TABLET TOUCH-SCROLLABLE TEMPLE EXPERIENCE (< 1024px) */}
      <section className="relative lg:hidden">
        <div className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-[#05070f] px-4 pt-24 pb-8 text-center sm:px-6">
          <TempleBackdrop activePillar={-1} progress={0} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(5,7,15,0.4)_0%,rgba(5,7,15,0.25)_35%,rgba(5,7,15,0.88)_72%,#05070f_100%)]"
          />

          <div className="relative z-10 mx-auto w-full max-w-xl rounded-3xl border border-[#d8ae5c]/25 bg-[#05070f]/75 p-5 backdrop-blur-md">
            <div className="hairline-flank mb-2 font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d8ae5c]">
              {PROFILE.heroLabel}
            </div>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[0.04em] sm:text-5xl">
              <span className="text-gradient-ivory">{PROFILE.firstName} </span>
              <span className="text-gradient-gold">{PROFILE.lastName}</span>
            </h1>
            <p className="mt-1.5 font-serif text-base italic text-[#fbe9b8]">
              {PROFILE.academicIdentity}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#efe6d6]/85">
              &ldquo;{PROFILE.heroDescription}&rdquo;
            </p>

            <div className="mt-5 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="#mobile-pillars"
                className="btn-celestial-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.12em]"
              >
                <span>EXPLORE MY WORLD</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#efe6d6]/30 bg-[#070a17]/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#efe6d6]"
              >
                <span>VIEW MY PROJECTS</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-4 grid w-full max-w-xl grid-cols-1 gap-2 rounded-2xl border border-[#d8ae5c]/30 bg-[#070a17]/88 p-3 text-center sm:grid-cols-3">
            {PROFILE.heroBottomFacts.map((fact) => (
              <div key={fact.label} className="py-1">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#d8ae5c]">
                  {fact.label}
                </div>
                <div className="font-serif text-sm font-semibold text-[#efe6d6]">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Touch-Scrollable 4 AI Pillars */}
        <div
          id="mobile-pillars"
          className="relative bg-[#05070f] px-4 py-14 sm:px-6"
        >
          <div className="mx-auto max-w-xl">
            <div className="mb-8 flex items-center justify-center gap-3">
              {AI_PILLARS.map((p) => (
                <a
                  key={p.id}
                  href={`#mobile-pillar-${p.id}`}
                  aria-label={`Jump to ${p.title}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8ae5c]/40 bg-[#0b1226] font-serif text-base font-semibold text-[#fbe9b8]"
                >
                  {p.symbol}
                </a>
              ))}
            </div>

            <div className="space-y-6">
              {AI_PILLARS.map((pillar) => (
                <motion.article
                  key={pillar.id}
                  id={`mobile-pillar-${pillar.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl border border-[#d8ae5c]/25 bg-[#070a17]/95 p-6 shadow-xl"
                >
                  <div
                    aria-hidden="true"
                    className="mb-4 h-[3px] w-10 rounded-full"
                    style={{ backgroundColor: pillar.barColor }}
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono uppercase tracking-[0.2em] text-[#efe6d6]/70">
                      {pillar.pillarLabel}
                    </span>
                    <span className="font-display text-[#e2b85a]">
                      {pillar.symbol}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#efe6d6]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 font-serif text-lg italic text-[#e2b85a]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 border-t border-[#efe6d6]/10 pt-4 text-sm leading-relaxed text-[#efe6d6]/80">
                    {pillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-[#efe6d6]/18 bg-[#0b1226] px-3 py-1 text-xs text-[#efe6d6]/85"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
