"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  MapPin,
  Sprout,
  Terminal,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ACCENT_MAP = {
  purple: {
    border: "hover:border-[#e2b85a]/65",
    glow: "from-[#e2b85a]/16 via-[#a9b8ff]/5 to-transparent",
    badge: "border-[#d8ae5c]/35 bg-[#e2b85a]/10 text-[#fbe9b8]",
    dot: "bg-[#e2b85a]",
  },
  cyan: {
    border: "hover:border-[#e2b85a]/65",
    glow: "from-[#a9b8ff]/18 via-[#e2b85a]/5 to-transparent",
    badge: "border-[#a9b8ff]/35 bg-[#a9b8ff]/10 text-[#efe6d6]",
    dot: "bg-[#a9b8ff]",
  },
  amber: {
    border: "hover:border-[#e2b85a]/65",
    glow: "from-[#d9644a]/18 via-[#e2b85a]/5 to-transparent",
    badge: "border-[#d9644a]/35 bg-[#d9644a]/10 text-[#efe6d6]",
    dot: "bg-[#d9644a]",
  },
  emerald: {
    border: "hover:border-[#e2b85a]/65",
    glow: "from-[#9fb07a]/18 via-[#e2b85a]/5 to-transparent",
    badge: "border-[#9fb07a]/35 bg-[#9fb07a]/10 text-[#efe6d6]",
    dot: "bg-[#9fb07a]",
  },
} as const;

const PILLAR_ROMAN = ["I", "II", "III", "IV"];

function ProjectPreviewCanvas({ project }: { project: ProjectItem }) {
  if (project.previewTheme === "finance") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#d8ae5c]/25 bg-[#05070f] p-4">
        <div className="flex items-center justify-between border-b border-[#efe6d6]/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-[#e2b85a]" aria-hidden="true" />
            <span className="font-mono text-[11px] text-[#efe6d6]">
              PaisaPath AI Engine
            </span>
          </div>
          <span className="rounded-full border border-[#d8ae5c]/30 bg-[#e2b85a]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#fbe9b8]">
            Advisor Bot
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Income / Expense", "Budget Track", "Goal Planner"].map((label) => (
            <div
              key={label}
              className="rounded-xl border border-[#efe6d6]/10 bg-[#0b1226]/70 p-2.5"
            >
              <div className="h-1.5 w-8 rounded-full bg-[#e2b85a]/75" />
              <div className="mt-2 font-mono text-[10px] text-[#efe6d6]/75">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-xl border border-[#d8ae5c]/25 bg-[#0f1530]/70 p-3">
          <div className="flex h-16 items-end gap-1.5">
            {[42, 68, 54, 82, 74, 92, 65].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-[#c99a3b] to-[#fbe9b8]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-[#efe6d6]/70">
            <span>Savings Analysis</span>
            <span className="text-[#e2b85a]">Calculation Engine</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewTheme === "food") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#d8ae5c]/25 bg-[#050814] p-4">
        <div className="flex items-center justify-between border-b border-[#efe6d6]/10 pb-2.5">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#a9b8ff]" aria-hidden="true" />
            <span className="font-mono text-[11px] text-[#efe6d6]">
              ShareBite · Pickup Map
            </span>
          </div>
          <span className="rounded-full border border-[#a9b8ff]/35 bg-[#a9b8ff]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#efe6d6]">
            Leaflet + OSM
          </span>
        </div>

        <div className="bg-tech-grid relative mt-3 h-28 overflow-hidden rounded-xl border border-[#d8ae5c]/20 bg-[#0b1226]">
          <svg
            aria-hidden="true"
            viewBox="0 0 300 120"
            className="h-full w-full opacity-80"
          >
            <path
              d="M 25 90 Q 95 25, 160 65 T 275 30"
              fill="none"
              stroke="rgba(226, 184, 90, 0.75)"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle cx="25" cy="90" r="6" fill="#e2b85a" />
            <circle cx="160" cy="65" r="6" fill="#a9b8ff" />
            <circle cx="275" cy="30" r="6" fill="#9fb07a" />
          </svg>
          <div className="absolute bottom-2 left-2 rounded-lg border border-[#d8ae5c]/25 bg-[#05070f]/85 px-2.5 py-1 font-mono text-[10px] text-[#fbe9b8] backdrop-blur-sm">
            Donor ↔ NGO Route · Expiry Priority
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#efe6d6]/70">
          <span>Email OTP Verified</span>
          <span className="text-[#a9b8ff]">PostgreSQL Live Tracking</span>
        </div>
      </div>
    );
  }

  if (project.previewTheme === "inventory") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#d8ae5c]/25 bg-[#09080c] p-4 font-mono">
        <div className="flex items-center justify-between border-b border-[#efe6d6]/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#d9644a]" aria-hidden="true" />
            <span className="text-[11px] text-[#efe6d6]">
              hybrid_inventory.bin
            </span>
          </div>
          <span className="rounded-full border border-[#d9644a]/35 bg-[#d9644a]/15 px-2.5 py-0.5 text-[10px] text-[#efe6d6]">
            C / C++ CLI
          </span>
        </div>

        <div className="mt-3 space-y-1.5 rounded-xl border border-[#d8ae5c]/20 bg-[#05070f]/80 p-3 text-[11px] leading-relaxed">
          <p className="text-[#e2b85a]">$ ./inventory_manager --mode=binary</p>
          <p className="text-[#efe6d6]/75">[OK] Binary storage loaded (CRUD + soft-delete)</p>
          <p className="text-[#efe6d6]/75">[OK] Duplicate ID guard &amp; input validation</p>
          <p className="text-[#9fb07a]">&gt; C &amp; C++ modular bridge active_</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#d8ae5c]/25 bg-[#060c0e] p-4">
      <div className="flex items-center justify-between border-b border-[#efe6d6]/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Sprout className="h-4 w-4 text-[#9fb07a]" aria-hidden="true" />
          <span className="font-mono text-[11px] text-[#efe6d6]">
            SoiloSync · Agri Dashboard
          </span>
        </div>
        <span className="rounded-full border border-[#9fb07a]/35 bg-[#9fb07a]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#efe6d6]">
          Pixel War 2K26
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: "Soil Moisture", tag: "Sensor" },
          { label: "Soil pH", tag: "Balance" },
          { label: "Nutrients", tag: "N · P · K" },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[#9fb07a]/25 bg-[#9fb07a]/[0.08] p-2.5"
          >
            <div className="font-mono text-[10px] text-[#9fb07a]">{metric.tag}</div>
            <div className="mt-1.5 text-xs font-semibold text-[#efe6d6]">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-[#efe6d6]/10 bg-[#05070f]/75 px-3 py-2 font-mono text-[10px] text-[#efe6d6]/70">
        <span>Fertilizer &amp; Crop Recommendations</span>
        <span className="text-[#9fb07a]">Farmer-First UI</span>
      </div>
    </div>
  );
}

function TiltProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const styleToken = ACCENT_MAP[project.accentColor];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
    });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
              : "transform 0.1s ease-out",
        }}
        className={`glass-panel group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-colors duration-300 sm:p-7 ${styleToken.border}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${styleToken.glow} opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
        />

        {/* Header */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#e2b85a]">
                BUILD {PILLAR_ROMAN[index]} OF IV
              </span>
              <span className={`h-1.5 w-1.5 rounded-full ${styleToken.dot}`} aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#efe6d6]/65">
                {project.category}
              </span>
            </div>
            <h3 className="mt-2.5 font-display text-2xl font-bold tracking-[0.03em] text-[#efe6d6] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 font-serif text-base italic text-[#d8ae5c]">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            data-cursor="INSPECT"
            aria-label={`Inspect ${project.title} details`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] text-[#efe6d6] transition-all hover:border-[#e2b85a] hover:bg-[#e2b85a]/15 hover:text-[#fbe9b8]"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Screenshot Placeholder Visual */}
        <div className="relative z-10 mt-5">
          <div className="relative h-52 w-full">
            <ProjectPreviewCanvas project={project} />
            <span className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-[#d8ae5c]/25 bg-[#05070f]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#efe6d6]/75 backdrop-blur-sm">
              UI Preview · Screenshot Placeholder
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="relative z-10 mt-5 text-sm leading-relaxed text-[#efe6d6]/80 sm:text-base">
          {project.description}
        </p>

        {/* Key Features */}
        <div className="relative z-10 mt-5 border-t border-[#efe6d6]/10 pt-4">
          <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#c9a55c]">
            Key Features
          </h4>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-xs text-[#efe6d6]/85"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e2b85a]"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="relative z-10 mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] ${styleToken.badge}`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CODE"
              className="btn-celestial-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#d8ae5c]/35 bg-[#0b1226]/70 px-4 py-2.5 font-mono text-xs text-[#efe6d6]/75 transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
            >
              <FolderGit2 className="h-4 w-4 text-[#e2b85a]" aria-hidden="true" />
              <span>GitHub Link (Placeholder)</span>
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="DEMO"
              className="btn-celestial-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#efe6d6]/25 bg-[#05070f]/60 px-4 py-2.5 font-mono text-xs text-[#efe6d6]/70 transition-colors hover:border-[#e2b85a] hover:text-[#fbe9b8]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#d8ae5c]" aria-hidden="true" />
              <span>Live Demo (Placeholder)</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setSelectedProject(null);
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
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
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="II"
          eyebrow="Featured Projects"
          title="SELECTED ENGINEERING & DESIGN BUILDS."
          emphasisWord="BUILDS."
          subtitle="From AI-powered personal finance and food redistribution logistics to low-level C/C++ persistence and AgriTech UI/UX systems."
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        closedby="any"
        className="portfolio-dialog w-full"
      >
        {selectedProject && (
          <div className="glass-panel-glow overflow-y-auto rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#d8ae5c]/20 pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#e2b85a]">
                  PROJECT {selectedProject.number} · {selectedProject.category}
                </span>
                <h1
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#efe6d6] sm:text-3xl"
                >
                  {selectedProject.title}
                </h1>
                <p className="font-serif text-base italic text-[#d8ae5c]">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] text-[#efe6d6] hover:border-[#e2b85a]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 h-56">
              <ProjectPreviewCanvas project={selectedProject} />
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#efe6d6]/80">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-[#c9a55c]">
                Implemented Capabilities
              </h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {selectedProject.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-xl border border-[#efe6d6]/10 bg-[#05070f]/65 px-3.5 py-2.5 text-sm text-[#efe6d6]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#e2b85a]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-[#d8ae5c]/30 bg-[#05070f]/75 p-4 text-xs leading-relaxed text-[#efe6d6]/75">
              <strong className="font-mono uppercase tracking-wider text-[#e2b85a]">
                Screenshot &amp; Link Placeholder Note:
              </strong>{" "}
              Replace the preview component or add verified repository/live demo URLs inside{" "}
              <code className="font-mono text-[#fbe9b8]">src/data/portfolio.ts</code> as they become publicly available.
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-celestial-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Open GitHub Repository
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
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
