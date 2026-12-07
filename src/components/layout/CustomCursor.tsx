"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribePointerCapability(callback: () => void) {
  const fine = window.matchMedia("(pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  fine.addEventListener("change", callback);
  reduced.addEventListener("change", callback);
  return () => {
    fine.removeEventListener("change", callback);
    reduced.removeEventListener("change", callback);
  };
}

function getPointerSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerCapability,
    getPointerSnapshot,
    getServerSnapshot
  );
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [isPointerHover, setIsPointerHover] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor]");
      if (interactive) {
        setIsPointerHover(true);
        setLabel(interactive.getAttribute("data-cursor") || "");
      } else {
        setIsPointerHover(false);
        setLabel("");
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#fbe9b8] shadow-[0_0_8px_#e2b85a] transition-opacity duration-150"
        style={{ opacity: label ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          label
            ? "-ml-10 -mt-10 h-20 w-20 border-[#e2b85a]/85 bg-[#e2b85a]/15 backdrop-blur-sm"
            : isPointerHover
              ? "-ml-6 -mt-6 h-12 w-12 border-[#e2b85a]/65 bg-[#e2b85a]/10"
              : "-ml-4 -mt-4 h-8 w-8 border-[#efe6d6]/30 bg-transparent"
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#fbe9b8]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
