"use client";

import { useRef } from "react";
import { SKILL_GROUPS } from "@/data/content";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsap(
    () => {
      const groups = gsap.utils.toArray<HTMLElement>(".skill-group");
      gsap.fromTo(
        groups,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    sectionRef,
    []
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            04 / Capabilities
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-text-primary">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="skill-group border-t border-border-subtle pt-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {group.category}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="font-sans text-base text-text-primary/90 transition-colors duration-200 hover:text-text-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
