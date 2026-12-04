"use client";

import { useRef } from "react";
import { ABOUT_CONTENT } from "@/data/content";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const lines = gsap.utils.toArray<HTMLElement>(".about-line");
      if (lines.length === 0) return;

      const mm = gsap.matchMedia();

      // Desktop: pin and progressively brighten lines on scroll
      mm.add("(min-width: 768px)", () => {
        gsap.set(lines, { opacity: 0.22 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top 18%",
            end: "+=110%",
            pin: true,
            scrub: 0.6,
          },
        });

        lines.forEach((line, idx) => {
          tl.to(
            line,
            {
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
            },
            idx * 0.45
          );
        });
      });

      // Mobile: clean stagger reveal without pinning
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          lines,
          { opacity: 0.25, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.14,
            ease: "power4.out",
            scrollTrigger: {
              trigger: triggerRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    sectionRef,
    []
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-border-subtle py-24 sm:py-32"
    >
      <div
        ref={triggerRef}
        className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {ABOUT_CONTENT.sectionLabel}
            </span>
          </div>

          <div className="space-y-7 lg:col-span-9">
            {ABOUT_CONTENT.lines.map((line, i) => (
              <p
                key={i}
                className="about-line font-serif text-[clamp(1.6rem,3.3vw,2.75rem)] leading-[1.22] tracking-[-0.02em] text-text-primary transition-opacity"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
