
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Flame, Palette, Trophy, Users } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AchievementsSection() {
  const topAward = ACHIEVEMENTS.find((item) => item.highlight);
  const otherAchievements = ACHIEVEMENTS.filter((item) => !item.highlight);

  return (
    <section
      id="achievements"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="V"
          eyebrow="Achievements & Hackathons"
          title="BUILT THROUGH EXPERIENCE."
          emphasisWord="EXPERIENCE."
          subtitle="Competitive hackathons, UI/UX design battles, and active developer community participation."
        />

        {/* Monumental Gold Spotlight for 1st Prize */}
        {topAward && (
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-panel-glow relative mt-14 overflow-hidden rounded-3xl p-7 sm:p-11"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(138,95,31,0.34),transparent)] blur-2xl"
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e2b85a]/50 bg-[#e2b85a]/15 px-4 py-1.5">
                  <Trophy className="h-4 w-4 text-[#fbe9b8]" aria-hidden="true" />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#fbe9b8]">
                    {topAward.type}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl font-semibold leading-tight text-gradient-gold sm:text-5xl">
                  {topAward.title}
                </h3>

                <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#d8ae5c]">
                  {topAward.organization}
                </p>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#efe6d6]/85">
                  {topAward.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {topAward.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#d8ae5c]/35 bg-[#05070f]/75 px-3.5 py-1 font-mono text-xs text-[#fbe9b8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-start lg:col-span-4 lg:justify-end">
                <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full border border-[#f6de9e]/60 bg-[radial-gradient(circle_at_35%_30%,#fbe9b8,#c99a3b_60%,#7a5420)] p-5 text-center text-[#1d140a] shadow-[0_0_50px_-6px_rgba(226,184,90,0.65)]">
                  <Trophy className="h-10 w-10 text-[#1d140a]" aria-hidden="true" />
                  <span className="mt-2 font-display text-3xl font-bold tracking-wide">
                    1ST
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
                    Place Honor
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Achievement Cards */}
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {otherAchievements.map((item, idx) => {
            const Icon = idx === 0 ? Flame : idx === 1 ? Palette : Users;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/55"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] text-[#e2b85a] transition-colors group-hover:border-[#e2b85a]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <Award className="h-4 w-4 text-[#d8ae5c]/55" aria-hidden="true" />
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d8ae5c]">
                    {item.type}
                  </span>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#efe6d6]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#efe6d6]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#efe6d6]/15 bg-[#05070f]/60 px-3 py-1 font-mono text-[11px] text-[#efe6d6]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
