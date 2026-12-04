"use client";

import { useEffect, useState } from "react";

export type CursorVariant = "default" | "pointer" | "view" | "hidden";

export function useCursorState() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) {
      return;
    }

    const raf = requestAnimationFrame(() => setEnabled(true));
    document.body.classList.add("has-custom-cursor");

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        const type = cursorTarget.dataset.cursor as CursorVariant;
        setVariant(type || "pointer");
        setLabel(cursorTarget.dataset.cursorLabel || "");
        return;
      }

      if (target.closest("a, button, [role='button']")) {
        setVariant("pointer");
        setLabel("");
        return;
      }

      setVariant("default");
      setLabel("");
    };

    const handleMouseLeaveWindow = () => {
      setVariant("hidden");
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-custom-cursor");
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
    };
  }, []);

  return { enabled, variant, label };
}
