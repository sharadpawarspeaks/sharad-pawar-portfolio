"use client";

import React, { useEffect, useRef } from "react";

interface SpaceParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: "ivory" | "blue" | "silver" | "gold";
  isSparkle: boolean;
}

const TINT_COLORS: Record<SpaceParticle["tint"], [number, number, number]> = {
  ivory: [239, 230, 214],
  blue: [169, 184, 255],
  silver: [224, 232, 248],
  gold: [246, 222, 158],
};

function pickTint(seed: number): SpaceParticle["tint"] {
  if (seed < 0.56) return "ivory";
  if (seed < 0.74) return "silver";
  if (seed < 0.89) return "blue";
  return "gold";
}

export function DeepSpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reducedMotion = reducedMotionQuery.matches;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureCanvas = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    const createParticles = (): SpaceParticle[] => {
      const isCompact = w < 768;
      const starCount = isCompact ? 80 : 165;
      const sparkleCount = isCompact ? 8 : 16;

      const stars: SpaceParticle[] = Array.from({ length: starCount }, () => {
        const tint = pickTint(Math.random());
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.08,
          vy: -(Math.random() * 0.1 + 0.03),
          r: Math.random() * 1.15 + 0.35,
          baseAlpha: Math.random() * 0.45 + 0.18,
          twinkleSpeed: Math.random() * 1.4 + 0.6,
          phase: Math.random() * Math.PI * 2,
          tint,
          isSparkle: false,
        };
      });

      const sparkles: SpaceParticle[] = Array.from(
        { length: sparkleCount },
        (_, i) => {
          const palette: SpaceParticle["tint"][] = ["gold", "blue", "silver"];
          const tint = palette[i % palette.length];
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.06,
            vy: -(Math.random() * 0.08 + 0.025),
            r: Math.random() * 1.1 + 1.2,
            baseAlpha: Math.random() * 0.35 + 0.35,
            twinkleSpeed: Math.random() * 1.1 + 0.7,
            phase: Math.random() * Math.PI * 2,
            tint,
            isSparkle: true,
          };
        }
      );

      return [...stars, ...sparkles];
    };

    let particles = createParticles();
    let rafId = 0;
    const start = performance.now();

    const drawFourPointSparkle = (
      x: number,
      y: number,
      size: number,
      rgb: [number, number, number],
      alpha: number
    ) => {
      const [r, g, b] = rgb;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 3.4);
      glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.65})`);
      glow.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${alpha * 0.18})`);
      glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, size * 3.4, 0, Math.PI * 2);
      ctx.fill();

      // Delicate 4-point cross flare
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.8})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x - size * 2.1, y);
      ctx.lineTo(x + size * 2.1, y);
      ctx.moveTo(x, y - size * 2.1);
      ctx.lineTo(x, y + size * 2.1);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 252, 243, ${Math.min(1, alpha * 1.15)})`;
      ctx.beginPath();
      ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
      ctx.fill();
    };

    const renderFrame = () => {
      const elapsed = (performance.now() - start) * 0.001;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) p.y = h + 8;
          if (p.x < -8) p.x = w + 8;
          if (p.x > w + 8) p.x = -8;
        }

        const twinkle = reducedMotion
          ? 1
          : 0.58 + 0.42 * Math.sin(elapsed * p.twinkleSpeed + p.phase);
        const alpha = p.baseAlpha * twinkle;
        const rgb = TINT_COLORS[p.tint];

        if (p.isSparkle) {
          drawFourPointSparkle(p.x, p.y, p.r, rgb, alpha);
        } else {
          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onResize = () => {
      configureCanvas();
      particles = createParticles();
      if (reducedMotion) {
        renderFrame();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      cancelAnimationFrame(rafId);
      renderFrame();
    };

    window.addEventListener("resize", onResize, { passive: true });
    reducedMotionQuery.addEventListener("change", onMotionChange);
    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      {/* Top gradient feather blending smoothly out of the landing hero */}
      <div className="absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#05070f] via-[#050711]/70 to-transparent" />

      {/* Sticky viewport cosmic sky covering all post-landing sections */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#050711]">
        {/* Subtle deep-space radial depth layers */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 72% 48% at 50% 8%, rgba(20, 32, 72, 0.36) 0%, transparent 72%)",
              "radial-gradient(circle at 18% 36%, rgba(169, 184, 255, 0.055) 0%, transparent 45%)",
              "radial-gradient(circle at 82% 68%, rgba(216, 174, 92, 0.045) 0%, transparent 48%)",
              "radial-gradient(ellipse 90% 70% at 50% 100%, rgba(11, 18, 38, 0.55) 0%, transparent 70%)",
            ].join(", "),
          }}
        />

        {/* Twinkling stars & slow-drifting silver/blue/gold sparkles */}
        <canvas ref={canvasRef} className="absolute inset-0" />
      </div>
    </div>
  );
}
