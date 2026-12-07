"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#tech", label: "Stack" },
  { href: "#achievements", label: "Honors" },
  { href: "#journey", label: "Chronicle" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const supportsNative =
      typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");

    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".scrollspy-nav a[href^='#']")
    );

    if (supportsNative) {
      const syncAria = () => {
        const current = document.querySelector(".scrollspy-nav a:target-current");
        navLinks.forEach((link) => {
          link.setAttribute("aria-current", link === current ? "true" : "false");
        });
      };
      syncAria();
      document.addEventListener("scrollend", syncAria);
      return () => document.removeEventListener("scrollend", syncAria);
    }

    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const active = link.getAttribute("href") === id;
              link.classList.toggle("target-current", active);
              link.setAttribute("aria-current", active ? "true" : "false");
            });
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border py-1.5 pl-3 pr-1.5 backdrop-blur-xl transition-all duration-300 sm:pl-4 sm:pr-2 ${
            scrolled
              ? "border-[#d8ae5c]/26 bg-[#050711]/92 shadow-[0_18px_48px_rgba(0,0,0,0.75)]"
              : "border-[#efe6d6]/14 bg-[#070a15]/82 shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
          }`}
        >
          <a
            href="#hero"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex shrink-0 items-center gap-3 rounded-full py-0.5 pr-2 text-sm font-semibold tracking-tight text-[#efe6d6]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8ae5c]/45 bg-[#0b1226] font-display text-xs font-bold text-[#e2b85a] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#fbe9b8]">
              SP
            </span>
            <span className="font-display text-base font-bold tracking-[0.1em]">
              SHARAD<span className="text-[#e2b85a]">.</span>
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav
              aria-label="Primary"
              className="scrollspy-nav hidden items-center gap-0.5 lg:flex"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-xs font-medium tracking-wide text-[#efe6d6]/80 transition-colors hover:text-[#fbe9b8]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              data-cursor="CONNECT"
              className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#f6ebd6_0%,#e6cf9f_100%)] px-5 py-2.5 text-xs font-bold tracking-wide text-[#191208] shadow-[0_6px_20px_-6px_rgba(246,222,158,0.45)] transition-all duration-200 hover:brightness-105 sm:inline-flex"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d8ae5c]/35 bg-[#0b1226]/90 text-[#efe6d6] transition-colors hover:border-[#e2b85a] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-label="Mobile navigation"
        closedby="any"
        className="mobile-drawer-dialog"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="mb-8 flex items-center justify-between border-b border-[#d8ae5c]/20 pb-4">
              <span className="font-display text-lg font-bold tracking-[0.12em] text-[#efe6d6]">
                MENU<span className="text-[#e2b85a]">.</span>
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d8ae5c]/35 bg-[#0b1226] text-[#efe6d6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile sections" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    closeDrawer();
                    if (item.href === "#hero") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className="flex items-center justify-between rounded-xl border border-transparent px-3 py-3 font-serif text-xl font-medium text-[#efe6d6]/80 transition-colors hover:border-[#d8ae5c]/30 hover:bg-[#0f1530]/70 hover:text-[#fbe9b8]"
                >
                  <span>{item.label}</span>
                  <span className="font-display text-xs text-[#e2b85a]">
                    {["I", "II", "III", "IV", "V", "VI", "VII"][idx]}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-[#d8ae5c]/20 pt-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#d8ae5c]">
              Direct Channels
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#d8ae5c]/25 bg-[#0b1226] px-4 py-2.5 text-sm text-[#efe6d6]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[#e2b85a]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#d8ae5c]/25 bg-[#0b1226] px-4 py-2.5 text-sm text-[#efe6d6]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[#e2b85a]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
