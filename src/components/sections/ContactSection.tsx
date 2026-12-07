"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  // Sync aria-invalid & error description + pre-Baseline :user-invalid fallback
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const dirtyState = new WeakMap<
      Element,
      { interacted: boolean; blurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, show: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const existing = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (show) existing.push(errorId);
      if (existing.length > 0) {
        el.setAttribute("aria-describedby", existing.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    };

    const announceFieldError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      clearTimeout(announceTimer);
      setLiveAnnouncement("");
      announceTimer = setTimeout(() => {
        setLiveAnnouncement(errorEl.textContent?.trim() || "");
      }, 450);
    };

    const syncField = (
      el: HTMLInputElement | HTMLTextAreaElement,
      announce = false,
      forceEvaluate = false
    ) => {
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : forceEvaluate
          ? !el.validity.valid
          : el.classList.contains("user-invalid-fallback");

      if (!supportsUserInvalid && forceEvaluate) {
        el.classList.toggle("user-invalid-fallback", invalid);
        el.classList.toggle("user-valid-fallback", !invalid);
      }

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceFieldError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input:not([data-honeypot]), textarea"
      )
      .forEach((field) => field.setAttribute("aria-invalid", "false"));

    const onBlur = (e: Event) => {
      const target = e.target;
      if (
        !(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) ||
        target.dataset.honeypot === "true"
      ) {
        return;
      }
      const st = dirtyState.get(target) || { interacted: false, blurred: false };
      st.blurred = true;
      dirtyState.set(target, st);
      syncField(target, true, st.interacted);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        !(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) ||
        target.dataset.honeypot === "true"
      ) {
        return;
      }
      const st = dirtyState.get(target) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyState.set(target, st);
      syncField(target, false, st.blurred);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        !(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) ||
        target.dataset.honeypot === "true"
      ) {
        return;
      }
      dirtyState.set(target, { interacted: true, blurred: true });
      announced.add(target);
      syncField(target, false, true);
    };

    const onReset = () => {
      setTimeout(() => {
        form
          .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
            "input:not([data-honeypot]), textarea"
          )
          .forEach((field) => {
            dirtyState.delete(field);
            field.classList.remove("user-invalid-fallback", "user-valid-fallback");
            field.setAttribute("aria-invalid", "false");
            linkError(field, false);
          });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
    };

    setSubmitting(true);
    setSubmitState({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        const errorText =
          response.status === 400 || response.status === 429
            ? data.error || "Something went wrong. Please try again or contact me directly."
            : "Something went wrong. Please try again or contact me directly.";

        setSubmitState({
          type: "error",
          message: errorText,
        });
        setLiveAnnouncement(errorText);
      } else {
        const successText =
          "Message sent successfully! Thank you for reaching out. I'll get back to you soon.";
        setSubmitState({
          type: "success",
          message: successText,
        });
        setLiveAnnouncement(successText);
        form.reset();
      }
    } catch {
      const errorText =
        "Something went wrong. Please try again or contact me directly.";
      setSubmitState({
        type: "error",
        message: errorText,
      });
      setLiveAnnouncement(errorText);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[28rem] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(216,174,92,0.14),transparent_65%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="VIII"
          eyebrow="Contact · Sharad Pawar"
          title="LET'S BUILD THE FUTURE WITH AI."
          emphasisWord="AI."
          subtitle="I'm always excited to connect with developers, innovators, recruiters, and people who love building meaningful things with technology."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/55">
              <div className="mb-3 border-b border-[#d8ae5c]/15 pb-3 font-display text-xs tracking-[0.2em] text-[#fbe9b8]">
                SHARAD PAWAR · B.TECH AI &amp; ML
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d8ae5c]/40 bg-[#0b1226] text-[#e2b85a]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#c9a55c]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      data-cursor="MAIL"
                      className="block break-all font-serif text-lg font-semibold text-[#efe6d6] transition-colors hover:text-[#fbe9b8] sm:text-xl"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#d8ae5c]/30 bg-[#05070f]/75 px-3.5 font-mono text-xs text-[#efe6d6] transition-colors hover:border-[#e2b85a]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#9fb07a]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#e2b85a]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Card */}
            <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/55">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#9fb07a]/40 bg-[#0b1226] text-[#9fb07a]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#c9a55c]">
                      Mobile
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      data-cursor="CALL"
                      className="block font-serif text-lg font-semibold text-[#efe6d6] transition-colors hover:text-[#fbe9b8] sm:text-xl"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy mobile number"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#d8ae5c]/30 bg-[#05070f]/75 px-3.5 font-mono text-xs text-[#efe6d6] transition-colors hover:border-[#e2b85a]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#9fb07a]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#e2b85a]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="glass-panel group flex items-center justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/55"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#a9b8ff]/40 bg-[#0b1226] text-[#a9b8ff]">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#c9a55c]">
                    LinkedIn
                  </p>
                  <p className="truncate font-serif text-lg font-semibold text-[#efe6d6] sm:text-xl">
                    /in/sharadpawarspeaks
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#d8ae5c] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fbe9b8]"
                aria-hidden="true"
              />
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="glass-panel group flex items-center justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2b85a]/55"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d8ae5c]/40 bg-[#0b1226] text-[#fbe9b8]">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#c9a55c]">
                    GitHub
                  </p>
                  <p className="truncate font-serif text-lg font-semibold text-[#efe6d6] sm:text-xl">
                    @sharadpawarspeaks
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#d8ae5c] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fbe9b8]"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Right column: TechFiesta-style Celestial Sanctuary Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-9">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                {/* Honeypot anti-bot field (hidden off-screen) */}
                <div aria-hidden="true" className="visually-hidden">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    data-honeypot="true"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#efe6d6]"
                    >
                      Full Name <span className="text-[#e2b85a]">*</span>
                    </label>
                    <span
                      id="name-hint"
                      className="mt-1 block text-xs text-[#efe6d6]/55"
                    >
                      At least 2 characters
                    </span>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      autoComplete="name"
                      aria-describedby="name-hint"
                      data-error="name-error"
                      placeholder="Ada Lovelace"
                      className="contact-field-control mt-2 w-full rounded-xl border border-[#d8ae5c]/25 bg-[#05070f]/80 px-4 py-3 text-sm text-[#efe6d6] placeholder:text-[#efe6d6]/40 focus:border-[#e2b85a] focus:outline-none"
                    />
                    <div
                      id="name-error"
                      className="contact-error-msg mt-2 items-center gap-1.5 text-xs text-[#d9644a]"
                    >
                      <span role="img" aria-label="Error">
                        <AlertCircle className="h-3.5 w-3.5" />
                      </span>
                      <span>Please enter your full name (at least 2 characters).</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#efe6d6]"
                    >
                      Email Address <span className="text-[#e2b85a]">*</span>
                    </label>
                    <span
                      id="email-hint"
                      className="mt-1 block text-xs text-[#efe6d6]/55"
                    >
                      Format: you@example.com
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      aria-describedby="email-hint"
                      data-error="email-error"
                      placeholder="you@example.com"
                      className="contact-field-control mt-2 w-full rounded-xl border border-[#d8ae5c]/25 bg-[#05070f]/80 px-4 py-3 text-sm text-[#efe6d6] placeholder:text-[#efe6d6]/40 focus:border-[#e2b85a] focus:outline-none"
                    />
                    <div
                      id="email-error"
                      className="contact-error-msg mt-2 items-center gap-1.5 text-xs text-[#d9644a]"
                    >
                      <span role="img" aria-label="Error">
                        <AlertCircle className="h-3.5 w-3.5" />
                      </span>
                      <span>Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[#efe6d6]"
                  >
                    Subject (Optional)
                  </label>
                  <span
                    id="subject-hint"
                    className="mt-1 block text-xs text-[#efe6d6]/55"
                  >
                    Collaboration, project inquiry, or opportunity
                  </span>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={160}
                    aria-describedby="subject-hint"
                    placeholder="Let's build something together"
                    className="mt-2 w-full rounded-xl border border-[#d8ae5c]/25 bg-[#05070f]/80 px-4 py-3 text-sm text-[#efe6d6] placeholder:text-[#efe6d6]/40 focus:border-[#e2b85a] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#efe6d6]"
                  >
                    Message <span className="text-[#e2b85a]">*</span>
                  </label>
                  <span
                    id="message-hint"
                    className="mt-1 block text-xs text-[#efe6d6]/55"
                  >
                    Share your idea or message (at least 10 characters)
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={5000}
                    aria-describedby="message-hint"
                    data-error="message-error"
                    placeholder="Tell me about what you're building or how we can collaborate..."
                    className="contact-field-control mt-2 w-full resize-y rounded-xl border border-[#d8ae5c]/25 bg-[#05070f]/80 px-4 py-3 text-sm text-[#efe6d6] placeholder:text-[#efe6d6]/40 focus:border-[#e2b85a] focus:outline-none"
                  />
                  <div
                    id="message-error"
                    className="contact-error-msg mt-2 items-center gap-1.5 text-xs text-[#d9644a]"
                  >
                    <span role="img" aria-label="Error">
                      <AlertCircle className="h-3.5 w-3.5" />
                    </span>
                    <span>Please enter a message with at least 10 characters.</span>
                  </div>
                </div>

                {submitState.type !== "idle" && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm ${
                      submitState.type === "success"
                        ? "border-[#9fb07a]/45 bg-[#9fb07a]/10 text-[#efe6d6]"
                        : "border-[#d9644a]/45 bg-[#d9644a]/10 text-[#efe6d6]"
                    }`}
                  >
                    {submitState.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9fb07a]" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d9644a]" aria-hidden="true" />
                    )}
                    <span>{submitState.message}</span>
                  </div>
                )}

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={submitting}
                    cursorLabel="SEND"
                    className="btn-celestial-gold w-full rounded-full px-8 py-3.5 text-sm font-bold tracking-wide disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span className="inline-flex items-center gap-2">
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="h-4 w-4" aria-hidden="true" />
                      )}
                      {submitting ? "Sending Message..." : "Send Message"}
                    </span>
                  </MagneticButton>
                </div>
              </form>

              <div aria-live="polite" className="visually-hidden">
                {liveAnnouncement}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
