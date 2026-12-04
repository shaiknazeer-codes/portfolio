"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS, type ArchiveProject } from "@/data/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function MoreProjectsSection() {
  const [hovered, setHovered] = useState<ArchiveProject | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(preview, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 110);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              03 / Archive
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-text-primary">
              More Projects
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
            Hover row to preview
          </p>
        </div>

        {/* Refined Table / List */}
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {ARCHIVE_PROJECTS.map((item) => (
            <a
              key={item.id}
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(item)}
              onBlur={() => setHovered(null)}
              className="group grid grid-cols-1 items-center gap-3 py-6 transition-colors duration-200 hover:bg-bg-elevated/50 md:grid-cols-12 md:gap-6 md:px-3"
            >
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-text-secondary md:hidden">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] border border-border-subtle px-2 py-0.5 font-mono text-[11px] text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-6">
                <span className="font-mono text-xs text-text-muted">
                  {item.year}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary transition-colors duration-200 group-hover:text-accent">
                  <span>Repo</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Cursor-following Image Preview (Desktop fine pointer only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-30 hidden w-72 overflow-hidden rounded-lg border border-border-strong bg-bg-elevated p-2 shadow-2xl transition-opacity duration-200 lg:block ${hovered ? "opacity-100" : "opacity-0"
          }`}
      >
        {hovered && (
          <div className="relative aspect-[640/420] w-full overflow-hidden rounded">
            <Image
              src={hovered.previewImage}
              alt={hovered.previewAlt}
              fill
              sizes="288px"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
