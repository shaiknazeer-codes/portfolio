"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { FLAGSHIP_PROJECTS, type FlagshipProject } from "@/data/content";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";

function FlagshipCaseStudy({ project }: { project: FlagshipProject }) {
  const cardRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      // Clip-path mask reveal on the device mockup
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(14% 0% 14% 0%)", opacity: 0.3 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "power4.out",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      // Subtle vertical parallax on the mockup frame
      if (imageInnerRef.current) {
        gsap.fromTo(
          imageInnerRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    cardRef,
    []
  );

  return (
    <article
      ref={cardRef}
      className="grid grid-cols-1 gap-10 border-t border-border-subtle py-16 lg:grid-cols-12 lg:gap-12 lg:py-24"
    >
      {/* Left: Narrative & Engineering Breakdown */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs tracking-[0.18em]"
              style={{ color: project.accentColor }}
            >
              {project.index}
            </span>
            <span className="h-px w-6 bg-border-strong" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
              {project.badge}
            </span>
          </div>

          <h3 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.03em] text-text-primary">
            {project.title}
          </h3>
          <p className="mt-2 font-sans text-base text-text-secondary">
            {project.subtitle}
          </p>

          {/* Problem & Solution */}
          <div className="mt-8 space-y-5 text-sm leading-relaxed text-text-secondary">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                Problem
              </span>
              <p className="mt-1.5 text-text-primary/90">{project.problem}</p>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                Solution
              </span>
              <p className="mt-1.5 text-text-primary/90">{project.solution}</p>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-7">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
              Key Capabilities
            </span>
            <ul className="mt-2.5 space-y-2">
              {project.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-text-secondary"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stack + Links */}
        <div className="mt-8 border-t border-border-subtle pt-6">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[4px] border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                data-cursor-label="LIVE"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200 hover:opacity-80"
                style={{ color: project.accentColor }}
              >
                <span>Live Site</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 hover:text-accent"
              >
                <Code2 size={14} />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Right: Device Mockup Frame with Parallax & Clip Reveal */}
      <div className="lg:col-span-7 lg:flex lg:items-center">
        <div
          ref={imageWrapRef}
          data-cursor="view"
          data-cursor-label="CASE"
          className="relative w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated p-3 sm:p-5"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${project.accentColor}66, transparent)`,
            }}
          />
          <div ref={imageInnerRef} className="relative aspect-[1200/760] w-full overflow-hidden rounded-lg">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              priority={project.index === "01"}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function FlagshipProjectsSection() {
  return (
    <section
      id="work"
      className="border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            02
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] tracking-[-0.03em] text-text-primary">
            Projects
          </h2>
        </div>

        <div>
          {FLAGSHIP_PROJECTS.map((project) => (
            <FlagshipCaseStudy key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
