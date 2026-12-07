"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  emphasisWord?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  emphasisWord,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  const renderTitle = () => {
    if (!emphasisWord || !title.includes(emphasisWord)) {
      return title;
    }
    const parts = title.split(emphasisWord);
    return (
      <>
        {parts[0]}
        <em className="font-serif italic text-[#e2b85a] not-italic-override">
          {emphasisWord}
        </em>
        {parts.slice(1).join(emphasisWord)}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 rounded-full border border-[#d8ae5c]/30 bg-[#0b1226]/80 px-4 py-1.5 backdrop-blur-md ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="text-[#e2b85a]" aria-hidden="true">
          ✦
        </span>
        <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#e2b85a]">
          {index}
        </span>
        <span className="h-1 w-1 rounded-full bg-[#d8ae5c]/60" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#efe6d6]/80">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-serif text-4xl font-semibold leading-[1.02] tracking-[-0.01em] text-[#efe6d6] sm:text-5xl lg:text-[4rem]">
        {renderTitle()}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#efe6d6]/70 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
