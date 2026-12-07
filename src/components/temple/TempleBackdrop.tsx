"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import templeBgCustom from "../../../public/images/temple-bg-custom.jpg";

interface TempleBackdropProps {
  activePillar: number; // -1 = hero, 0..3 = pillars, 4 = climax
  progress: number;
}

interface SkyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  kind: "star" | "ember";
  phase: number;
}

const PILLAR_BEAM_COLORS = [
  { hex: "#e2b85a", glow: "rgba(226, 184, 90, 0.34)" }, // α ML
  { hex: "#a9b8ff", glow: "rgba(169, 184, 255, 0.32)" }, // β GenAI
  { hex: "#9fb07a", glow: "rgba(159, 176, 122, 0.30)" }, // γ CV
  { hex: "#d9644a", glow: "rgba(217, 100, 74, 0.30)" }, // δ DS
];

function getCameraTransform(activePillar: number, progress: number) {
  // Initial view shows the wide unzoomed temple (scale 1.0).
  // Pillar states match the TechFiesta scroll-zoom framing (scale ~1.38-1.42)
  // while panning laterally so the active pillars sit beside each alternating card.
  if (activePillar === 0) return { scale: 1.38, tx: 10.5, ty: 2.5 };
  if (activePillar === 1) return { scale: 1.42, tx: 5.5, ty: 2.5 };
  if (activePillar === 2) return { scale: 1.42, tx: -5.5, ty: 2.5 };
  if (activePillar === 3) return { scale: 1.38, tx: -10.5, ty: 2.5 };
  if (activePillar === 4) return { scale: 1.14, tx: 0, ty: 0 };
  const zoom = 1 + Math.min(1, progress / 0.14) * 0.08;
  return { scale: zoom, tx: 0, ty: 0 };
}

export function TempleBackdrop({
  activePillar,
  progress,
}: TempleBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  // Subtle mouse parallax
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * -8;
      targetY = (e.clientY / window.innerHeight - 0.5) * -5;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Starfield, constellations & rising golden embers canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const starCount = w < 768 ? 55 : 115;
    const emberCount = w < 768 ? 18 : 36;

    const particles: SkyParticle[] = [
      ...Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.78,
        vx: 0,
        vy: 0,
        r: Math.random() * 1.3 + 0.4,
        alpha: Math.random() * 0.55 + 0.25,
        kind: "star" as const,
        phase: Math.random() * Math.PI * 2,
      })),
      ...Array.from({ length: emberCount }, () => ({
        x: w * 0.2 + Math.random() * w * 0.6,
        y: h * 0.45 + Math.random() * h * 0.55,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(Math.random() * 0.42 + 0.14),
        r: Math.random() * 1.8 + 0.7,
        alpha: Math.random() * 0.55 + 0.2,
        kind: "ember" as const,
        phase: Math.random() * Math.PI * 2,
      })),
    ];

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const start = performance.now();

    const draw = () => {
      const t = (performance.now() - start) * 0.001;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (p.kind === "star") {
          const twinkle = reducedMotion
            ? p.alpha
            : p.alpha * (0.65 + 0.35 * Math.sin(t * 1.5 + p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(239, 230, 214, ${twinkle})`;
          ctx.fill();
        } else {
          if (!reducedMotion) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < h * 0.2) p.y = h + 10;
            if (p.x < 0) p.x = w;
            if (p.x > w) p.x = 0;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(246, 222, 158, ${p.alpha})`;
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const cam = getCameraTransform(activePillar, progress);
  const activeBeam =
    activePillar >= 0 && activePillar <= 3
      ? PILLAR_BEAM_COLORS[activePillar]
      : null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#030611]"
    >
      {/* Layer 1: Deep Nocturnal Cosmic Sky matching image perimeter */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 42%, rgba(16, 28, 64, 0.42) 0%, rgba(7, 13, 29, 0.65) 55%, #030611 92%)",
        }}
      />

      {/* Ambient Pillar Glow */}
      <div
        className="absolute left-1/2 bottom-[8%] h-72 w-[48rem] -translate-x-1/2 rounded-full blur-[100px] transition-colors duration-700"
        style={{
          background: activeBeam
            ? activeBeam.glow
            : "rgba(216, 174, 92, 0.16)",
        }}
      />

      {/* Layer 2: Full-Viewport Greek AI Temple Artwork */}
      <div
        className="absolute inset-0 z-[1] flex items-center justify-center transition-transform duration-700 ease-out will-change-transform"
        style={{
          transformOrigin: "center 42%",
          transform: `translate3d(${cam.tx}%, ${cam.ty}%, 0) scale(${cam.scale})`,
        }}
      >
        <div
          ref={parallaxRef}
          className="relative h-[calc(100%+16px)] w-[calc(100%+16px)] will-change-transform"
        >
          <Image
            src={templeBgCustom}
            alt="Greek Temple of Intelligence Pillars"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center select-none"
          />
        </div>
      </div>

      {/* Layer 3: Twinkling Starfield & Rising Golden Embers */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[2]"
      />
    </div>
  );
}
