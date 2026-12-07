"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, Compass, Cpu, GitBranch, Lightbulb, Users } from "lucide-react";
import { PROFILE, VERIFIED_STATS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const HIGHLIGHT_ICONS = [
  Lightbulb,
  Cpu,
  Code2,
  Users,
  Compass,
  GitBranch,
];

const ROMAN_INDICES = ["I", "II", "III", "IV", "V", "VI"];

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="III"
          eyebrow="About Me"
          title={PROFILE.aboutTitle}
          emphasisWord="CODE."
          subtitle={PROFILE.aboutLead}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Editorial Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel-glow group relative overflow-hidden rounded-3xl p-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d8ae5c]/30 bg-[#070a17]">
                <Image
                  src="/images/sharad-pawar.jpg"
                  alt="Portrait of Sharad Pawar"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070f] via-[#05070f]/20 to-[#d8ae5c]/10"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-xl font-bold tracking-[0.04em] text-[#efe6d6]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 font-serif text-sm italic text-[#e2b85a]">
                    {PROFILE.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-1 font-mono text-xs text-[#efe6d6]/70">
                <span>ID // SHARADPAWARSPEAKS</span>
                <span className="font-display text-[11px] tracking-[0.2em] text-[#d8ae5c]">
                  BUILDER
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bio + Roman-numbered editorial pillars */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <p className="font-serif text-xl leading-relaxed text-[#efe6d6] sm:text-2xl">
                {PROFILE.aboutBody}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 font-mono text-xs">
                {[
                  "Software Development",
                  "AI-Powered Applications",
                  "UI/UX Craft",
                  "Emerging Technologies",
                ].map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full border border-[#d8ae5c]/30 bg-[#e2b85a]/10 px-3.5 py-1.5 text-[#fbe9b8]"
                  >
                    {focus}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#d8ae5c]/20 pt-6 sm:grid-cols-4">
                <div>
                  <div className="font-serif text-3xl font-semibold text-gradient-gold">
                    <AnimatedCounter value={VERIFIED_STATS.featuredProjectsCount} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#efe6d6]/65">
                    Projects
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-semibold text-gradient-gold">
                    <AnimatedCounter value={VERIFIED_STATS.firstPrizeCount} suffix="st" />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#efe6d6]/65">
                    Hackday Prize
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-semibold text-gradient-gold">
                    <AnimatedCounter value={VERIFIED_STATS.verifiedSkillsCount} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#efe6d6]/65">
                    Verified Skills
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-semibold text-gradient-gold">
                    <AnimatedCounter value={VERIFIED_STATS.certificationsCount} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#efe6d6]/65">
                    Credentials
                  </div>
                </div>
              </div>
            </motion.div>

            {/* TechFiesta-inspired border-top Roman-numeral pillars */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {PROFILE.aboutHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06 }}
                    className="group border-t border-[#d8ae5c]/30 pt-5 transition-colors hover:border-[#e2b85a]"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#c9a55c]">
                        {ROMAN_INDICES[idx]}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#d8ae5c]/75 transition-colors group-hover:text-[#fbe9b8]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#efe6d6]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#efe6d6]/70">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
