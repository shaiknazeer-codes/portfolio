"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CONTACT_CONTENT, SITE_CONFIG } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API unavailable
      window.location.href = `mailto:${CONTACT_CONTENT.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-border-subtle py-28 sm:py-40"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          {CONTACT_CONTENT.eyebrow}
        </span>

        <h2 className="mt-5 max-w-5xl font-serif text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.95] tracking-[-0.04em] text-text-primary">
          {CONTACT_CONTENT.headline}
        </h2>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {CONTACT_CONTENT.subcopy}
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <MagneticButton
            href={`mailto:${CONTACT_CONTENT.email}`}
            className="group gap-2.5 rounded-full bg-accent px-7 py-4 font-mono text-xs uppercase tracking-[0.14em] text-accent-fg transition-colors duration-200 hover:bg-accent-hover"
          >
            <Mail size={15} />
            <span>{CONTACT_CONTENT.email}</span>
          </MagneticButton>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
            <span>{copied ? CONTACT_CONTENT.copiedLabel : CONTACT_CONTENT.copyLabel}</span>
          </button>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-8 border-t border-border-subtle pt-8">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
          >
            <span>GitHub</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
          >
            <span>Resume</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>

      {/* Subtle Slide-up Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-accent/40 bg-bg-elevated px-5 py-3 font-mono text-xs text-text-primary shadow-xl"
          >
            <Check size={14} className="text-accent" />
            <span>{CONTACT_CONTENT.copiedLabel}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
