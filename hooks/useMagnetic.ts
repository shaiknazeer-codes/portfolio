"use client";

import { useEffect, type RefObject } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface MagneticOptions {
  strength?: number;
  duration?: number;
}

/**
 * Adds subtle magnetic pull toward the pointer on fine-pointer devices.
 * Animates transform only (x/y) with power4.out easing.
 */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  options: MagneticOptions = {}
) {
  const { strength = 0.28, duration = 0.35 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const xTo = gsap.quickTo(el, "x", {
      duration,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration,
      ease: "power3.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref, strength, duration]);
}
