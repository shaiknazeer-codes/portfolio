"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const STORAGE_KEY = "sn_preloader_seen";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }

    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!visible || !overlayRef.current) return;

    const finish = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
      setVisible(false);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.fromTo(
        textRef.current,
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.65, ease: "power4.out" }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power4.out" },
          "-=0.3"
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power4.inOut",
          },
          "+=0.15"
        );
    }, overlayRef);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary px-6"
    >
      <div className="overflow-hidden">
        <span
          ref={textRef}
          className="block font-serif text-4xl tracking-tight text-text-primary sm:text-6xl"
        >
          {SITE_CONFIG.name}
        </span>
      </div>
      <div className="mt-4 h-px w-36 overflow-hidden bg-border-subtle">
        <div
          ref={lineRef}
          className="h-full w-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <button
        type="button"
        onClick={() => {
          try {
            sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            // ignore
          }
          setVisible(false);
        }}
        className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted transition-colors duration-200 hover:text-text-primary"
      >
        Skip
      </button>
    </div>
  );
}
