"use client";

import { useEffect, useRef } from "react";
import { useCursorState } from "@/hooks/useCursor";
import { gsap } from "@/lib/gsap";

export function CustomCursor() {
  const { enabled, variant, label } = useCursorState();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return;

    const dotX = gsap.quickTo(dotRef.current, "x", {
      duration: 0.12,
      ease: "power3.out",
    });
    const dotY = gsap.quickTo(dotRef.current, "y", {
      duration: 0.12,
      ease: "power3.out",
    });
    const ringX = gsap.quickTo(ringRef.current, "x", {
      duration: 0.32,
      ease: "power3.out",
    });
    const ringY = gsap.quickTo(ringRef.current, "y", {
      duration: 0.32,
      ease: "power3.out",
    });

    const handleMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHidden = variant === "hidden";
  const isPointer = variant === "pointer";
  const isView = variant === "view";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden md:block"
    >
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent transition-opacity duration-200 ${
          isHidden || isView ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-200 ${
          isHidden
            ? "opacity-0"
            : isView
            ? "-ml-10 -mt-10 h-20 w-20 border-accent bg-accent/15 opacity-100"
            : isPointer
            ? "-ml-6 -mt-6 h-12 w-12 border-accent/80 bg-accent/10 opacity-100"
            : "-ml-4 -mt-4 h-8 w-8 border-text-primary/35 opacity-100"
        }`}
      >
        {isView && label && (
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-primary">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
