"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Creates a GSAP context scoped to `scopeRef` and automatically reverts on unmount.
 * Respects `prefers-reduced-motion` unless `ignoreReducedMotion` is true.
 */
export function useGsap(
  callback: (ctx: gsap.Context) => void,
  scopeRef: RefObject<HTMLElement | null>,
  deps: React.DependencyList = [],
  ignoreReducedMotion = false
) {
  useIsomorphicLayoutEffect(() => {
    if (!scopeRef.current) return;
    if (!ignoreReducedMotion && prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context((self) => {
      callback(self);
    }, scopeRef);

    return () => {
      ctx.revert();
    };
  }, deps);
}
