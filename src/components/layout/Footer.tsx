"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#d8ae5c]/20 bg-[#050711] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-10 md:flex-row md:items-center"
        >
          <div>
            <div className="font-display text-2xl font-bold tracking-[0.06em] sm:text-3xl">
              <span className="text-gradient-ivory">SHARAD </span>
              <span className="text-gradient-gold">PAWAR.</span>
            </div>
            <p className="mt-2 max-w-md font-serif text-base italic text-[#efe6d6]/70">
              {PROFILE.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sharad Pawar on GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8ae5c]/25 bg-[#0b1226] text-[#efe6d6]/80 transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sharad Pawar on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8ae5c]/25 bg-[#0b1226] text-[#efe6d6]/80 transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Sharad Pawar"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8ae5c]/25 bg-[#0b1226] text-[#efe6d6]/80 transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Call Sharad Pawar"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8ae5c]/25 bg-[#0b1226] text-[#efe6d6]/80 transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <MagneticButton
              onClick={scrollToTop}
              ariaLabel="Back to top"
              cursorLabel="TOP"
              className="ml-2 inline-flex h-11 items-center gap-2 rounded-full border border-[#d8ae5c]/40 bg-[#0b1226] px-5 font-mono text-xs uppercase tracking-wider text-[#fbe9b8] transition-colors hover:border-[#e2b85a] hover:bg-[#e2b85a]/15"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#d8ae5c]/15 pt-6 font-mono text-xs text-[#efe6d6]/55 sm:flex-row sm:items-center">
          <p>&copy; 2026 {PROFILE.name}. Crafted with curiosity &amp; code.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#about" className="hover:text-[#fbe9b8]">About</a>
            <a href="#tech" className="hover:text-[#fbe9b8]">Stack</a>
            <a href="#projects" className="hover:text-[#fbe9b8]">Projects</a>
            <a href="#achievements" className="hover:text-[#fbe9b8]">Honors</a>
            <a href="#contact" className="hover:text-[#fbe9b8]">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
