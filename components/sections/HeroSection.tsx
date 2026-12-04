"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { HERO_CONTENT } from "@/data/content";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const lines = gsap.utils.toArray<HTMLElement>(".hero-reveal-line");
      const meta = gsap.utils.toArray<HTMLElement>(".hero-reveal-meta");

      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "power4.out",
          delay: 0.15,
        }
      );

      gsap.fromTo(
        meta,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power4.out",
          delay: 0.45,
        }
      );
    },
    sectionRef,
    []
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between pb-10 pt-28 sm:pt-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="hero-reveal-meta mb-8 flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary">
            {HERO_CONTENT.eyebrow}
          </span>
        </div>

        {/* Display Name & Role */}
        <div className="max-w-5xl">
          <div className="overflow-hidden">
            <h1 className="hero-reveal-line font-serif text-[clamp(3.4rem,9.5vw,8.5rem)] leading-[0.94] tracking-[-0.04em] text-text-primary">
              {HERO_CONTENT.name}
            </h1>
          </div>

          <div className="mt-4 overflow-hidden">
            <p className="hero-reveal-line font-sans text-[clamp(1.25rem,2.6vw,2.15rem)] font-light tracking-[-0.02em] text-text-secondary">
              {HERO_CONTENT.title}{" "}
              <span className="font-mono text-sm uppercase tracking-[0.14em] text-accent sm:ml-3 sm:text-base">
                ({HERO_CONTENT.subtitle})
              </span>
            </p>
          </div>
        </div>

        {/* Value Statement + Magnetic CTAs */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 md:mt-16 md:grid-cols-12 md:items-end">
          <div className="overflow-hidden md:col-span-7">
            <p className="hero-reveal-line max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {HERO_CONTENT.valueStatement}
            </p>
          </div>

          <div className="hero-reveal-meta flex flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
            <MagneticButton
              href={HERO_CONTENT.primaryCta.href}
              className="group gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-accent-fg transition-colors duration-200 hover:bg-accent-hover"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </MagneticButton>

            <MagneticButton
              href={HERO_CONTENT.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group gap-2 rounded-full border border-border-strong bg-transparent px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <FileText size={14} />
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="mx-auto mt-12 flex w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#about"
          className="hero-reveal-meta group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted transition-colors duration-200 hover:text-text-primary"
        >
          <ArrowDown
            size={14}
            className="text-accent transition-transform duration-300 group-hover:translate-y-1"
          />
          <span>{HERO_CONTENT.scrollCue}</span>
        </a>

        <span className="hero-reveal-meta hidden font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted sm:inline">
          Portfolio / 2026
        </span>
      </div>
    </section>
  );
}
