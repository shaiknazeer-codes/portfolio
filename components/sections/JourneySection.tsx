"use client";

import { useRef, useState } from "react";
import { Award, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { JOURNEY_CONTENT } from "@/data/content";
import { useGsap } from "@/hooks/useGsap";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGsap(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".journey-chapter");
      if (items.length === 0) return;

      // Scrubbed vertical progress rail across the full journey track
      if (railFillRef.current && trackRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 45%",
              end: "bottom 65%",
              scrub: 0.4,
            },
          }
        );
      }

      const mm = gsap.matchMedia();

      // Desktop: reveal each chapter + highlight active chapter on scroll
      mm.add("(min-width: 768px)", () => {
        items.forEach((item, idx) => {
          const inner = item.querySelector(".journey-chapter-inner");

          if (inner) {
            gsap.fromTo(
              inner,
              { y: 28, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                duration: 0.85,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          ScrollTrigger.create({
            trigger: item,
            start: "top 52%",
            end: "bottom 52%",
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      });

      // Mobile: clean staggered reveal
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          items,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 78%",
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

  const total = JOURNEY_CONTENT.milestones.length;
  const activeMilestone = JOURNEY_CONTENT.milestones[activeIndex];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative border-t border-border-subtle py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column: Chapter Counter & Editorial Title */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                {JOURNEY_CONTENT.sectionLabel}
              </span>

              <h2 className="mt-4 font-serif text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.06] tracking-[-0.03em] text-text-primary">
                {JOURNEY_CONTENT.heading}
              </h2>

              {/* Live Chapter Readout (Desktop) */}
              <div className="mt-10 hidden border-t border-border-subtle pt-6 lg:block">
                <div className="flex items-baseline gap-2 font-mono">
                  <span className="text-3xl font-light tracking-tight text-text-primary">
                    {activeMilestone?.index ?? "01"}
                  </span>
                  <span className="text-xs text-text-muted">
                    / 0{total}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {activeMilestone?.tag}
                </p>
              </div>
            </div>
          </div>

          {/* Right Scrolling Track with Scrubbed Copper Rail */}
          <div ref={trackRef} className="relative pl-7 sm:pl-10 lg:col-span-8">
            {/* Architectural Hairline Track */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 w-px bg-border-subtle"
            >
              <div
                ref={railFillRef}
                className="h-full w-full origin-top bg-accent"
                style={{ transform: "scaleY(0)" }}
              />
            </div>

            <div className="space-y-14 sm:space-y-20">
              {JOURNEY_CONTENT.milestones.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={item.index}
                    className="journey-chapter relative"
                  >
                    {/* Node Marker on the Hairline */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[43px] ${item.isCurrent
                        ? "border-accent bg-accent shadow-[0_0_0_4px_rgba(196,113,59,0.18)]"
                        : isActive
                          ? "border-accent bg-bg-primary"
                          : "border-border-strong bg-bg-primary"
                        }`}
                    />

                    <div
                      className={`journey-chapter-inner rounded-xl border p-6 transition-colors duration-300 sm:p-8 ${item.isCurrent
                        ? "border-accent/40 bg-bg-elevated"
                        : isActive
                          ? "border-border-strong bg-bg-elevated/80"
                          : "border-border-subtle bg-bg-elevated/40"
                        }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs tracking-[0.16em] text-accent">
                            {item.index}
                          </span>
                          <span className="h-px w-4 bg-border-strong" />
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                            {item.period}
                          </span>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${item.isCurrent
                            ? "border-accent/50 bg-accent/15 text-accent"
                            : "border-border-subtle text-text-secondary"
                            }`}
                        >
                          {item.isCurrent && (
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                          )}
                          <span>{item.tag}</span>
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.12] tracking-[-0.02em] text-text-primary">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                        {item.context}
                      </p>

                      {item.highlight && (
                        <div className="mt-5 inline-flex items-center gap-2 rounded-[4px] border border-border-subtle bg-bg-primary/70 px-3 py-1.5 font-mono text-[11px] text-text-secondary">
                          {item.index === "01" || item.index === "04" ? (
                            <Award size={13} className="text-accent" />
                          ) : item.index === "05" ? (
                            <Sparkles size={13} className="text-accent" />
                          ) : item.index === "03" ? (
                            <ArrowUpRight size={13} className="text-accent" />
                          ) : (
                            <Code2 size={13} className="text-accent" />
                          )}
                          <span>{item.highlight}</span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

