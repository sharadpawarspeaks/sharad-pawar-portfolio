"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Braces,
  Cpu,
  Database,
  Layers,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { TECH_CATEGORIES, type TechCategoryId } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORY_ICONS: Record<TechCategoryId, React.ElementType> = {
  programming: Braces,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  ai: Sparkles,
};

const CATEGORY_ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<"all" | TechCategoryId>("all");

  const visibleCategories =
    activeTab === "all"
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="tech"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="IV"
            eyebrow="Tech Stack"
            title="TOOLS & TECHNOLOGIES."
            emphasisWord="TECHNOLOGIES."
            subtitle="Verified technologies across systems programming, modern full-stack web development, databases, design tooling, and AI concepts."
          />

          <div className="glass-panel inline-flex items-center gap-2 self-start rounded-full px-4 py-2 font-mono text-xs text-[#efe6d6]/80">
            <Cpu className="h-4 w-4 text-[#e2b85a]" aria-hidden="true" />
            <span>Interactive Category Filter</span>
          </div>
        </div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label="Technology categories"
          className="mt-10 flex items-center gap-2 overflow-x-auto border-b border-[#d8ae5c]/20 pb-2"
        >
          <button
            type="button"
            role="tab"
            id="tab-all"
            aria-selected={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            className="relative shrink-0 rounded-xl px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[#efe6d6]/70 transition-colors hover:text-[#fbe9b8] aria-selected:bg-[#e2b85a]/10 aria-selected:text-[#fbe9b8]"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#e2b85a]" aria-hidden="true" />
              All Stack
            </span>
          </button>

          {TECH_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={activeTab === category.id}
                onClick={() => setActiveTab(category.id)}
                className="relative shrink-0 rounded-xl px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[#efe6d6]/70 transition-colors hover:text-[#fbe9b8] aria-selected:bg-[#e2b85a]/10 aria-selected:text-[#fbe9b8]"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-[#e2b85a]" aria-hidden="true" />
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tabpanel */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: catIdx * 0.05 }}
                className={`glass-panel group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/60 ${
                  activeTab !== "all" ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#e2b85a]/15 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
                />

                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d8ae5c]/35 bg-[#0b1226] text-[#e2b85a]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#efe6d6]">
                        {category.label}
                      </h3>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#c9a55c]">
                        {category.items.length} Verified Skills
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-xs tracking-[0.22em] text-[#d8ae5c]/70">
                    {CATEGORY_ROMAN[TECH_CATEGORIES.findIndex((c) => c.id === category.id)]}
                  </span>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-[#efe6d6]/70">
                  {category.description}
                </p>

                <div
                  className={`grid gap-2.5 ${
                    activeTab !== "all"
                      ? "sm:grid-cols-2 lg:grid-cols-3"
                      : "grid-cols-1"
                  }`}
                >
                  {category.items.map((tech) => (
                    <div
                      key={`${category.id}-${tech.name}`}
                      className="group/item flex items-start justify-between gap-3 rounded-2xl border border-[#efe6d6]/10 bg-[#05070f]/60 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d8ae5c]/45"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#e2b85a] transition-transform duration-200 group-hover/item:scale-125"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-sm font-semibold text-[#efe6d6]">
                            {tech.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#efe6d6]/60">
                          {tech.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
