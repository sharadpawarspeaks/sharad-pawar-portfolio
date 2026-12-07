"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Expand, Globe, Sparkles, Terminal, X } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CERT_ACCENTS = {
  cyan: {
    ring: "border-[#a9b8ff]/40 bg-[#a9b8ff]/10 text-[#a9b8ff]",
    glow: "from-[#a9b8ff]/16 to-transparent",
  },
  purple: {
    ring: "border-[#d8ae5c]/40 bg-[#e2b85a]/10 text-[#fbe9b8]",
    glow: "from-[#e2b85a]/16 to-transparent",
  },
  amber: {
    ring: "border-[#d9644a]/40 bg-[#d9644a]/10 text-[#efe6d6]",
    glow: "from-[#d9644a]/16 to-transparent",
  },
} as const;

function CertificateThumbnail({ cert }: { cert: CertificationItem }) {
  const accent = CERT_ACCENTS[cert.accent];
  const Icon =
    cert.domain === "Programming"
      ? Terminal
      : cert.domain === "Community & Open Source"
        ? Sparkles
        : Globe;

  return (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#d8ae5c]/25 bg-[#05070f] p-4">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow}`}
      />
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#d8ae5c]">
          Verified Credential
        </span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border ${accent.ring}`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#efe6d6]/60">
            {cert.issuer}
          </p>
          <p className="line-clamp-1 font-serif text-base font-semibold text-[#efe6d6]">
            {cert.title}
          </p>
        </div>
        <BadgeCheck className="h-5 w-5 shrink-0 text-[#e2b85a]" aria-hidden="true" />
      </div>
    </div>
  );
}

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setSelectedCert(null);
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
    }

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section
      id="certifications"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="VI"
          eyebrow="Certifications & Learning"
          title="CONTINUOUS LEARNING & CREDENTIALS."
          emphasisWord="CREDENTIALS."
          subtitle="Verified certifications and community science participation spanning NASA Open Science, Remote Sensing, C/C++ proficiency, and open-source hackdays."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel group flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/55"
            >
              <div>
                <CertificateThumbnail cert={cert} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#d8ae5c]">
                    {cert.domain}
                  </span>
                  <Award className="h-4 w-4 text-[#d8ae5c]/60" aria-hidden="true" />
                </div>

                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#efe6d6]">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#efe6d6]/70">
                  {cert.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#efe6d6]/10 pt-4">
                <span className="font-mono text-[11px] text-[#efe6d6]/55">
                  {cert.issuer}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  data-cursor="VIEW"
                  aria-label={`Preview ${cert.title}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] px-3.5 py-1.5 font-mono text-[11px] text-[#fbe9b8] transition-colors hover:border-[#e2b85a] hover:bg-[#e2b85a]/15"
                >
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="cert-modal-title"
        closedby="any"
        className="portfolio-dialog w-full"
      >
        {selectedCert && (
          <div className="glass-panel-glow rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#d8ae5c]/20 pb-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#e2b85a]">
                  {selectedCert.domain}
                </span>
                <h1
                  id="cert-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-[#efe6d6] sm:text-3xl"
                >
                  {selectedCert.title}
                </h1>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] text-[#efe6d6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              <CertificateThumbnail cert={selectedCert} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#efe6d6]/80 sm:text-base">
              {selectedCert.description}
            </p>

            <div className="mt-5 rounded-2xl border border-dashed border-[#d8ae5c]/30 bg-[#05070f]/75 p-4 font-mono text-xs text-[#efe6d6]/75">
              Issuer: <span className="text-[#fbe9b8]">{selectedCert.issuer}</span> · Add official certificate image asset or verification link here when available.
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] px-5 py-2.5 text-xs font-semibold text-[#efe6d6] hover:border-[#e2b85a]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
