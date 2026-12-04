"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { prefersReducedMotion } from "@/lib/gsap";

type Theme = "dark" | "light";
const STORAGE_KEY = "sn_theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
      const initial = saved === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", initial);
      const raf = requestAnimationFrame(() => setTheme(initial));
      return () => cancelAnimationFrame(raf);
    } catch {
      // ignore
    }
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";

    const commit = () => {
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore
      }
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
      };
    };

    if (
      typeof doc.startViewTransition === "function" &&
      buttonRef.current &&
      !prefersReducedMotion()
    ) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(commit);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 480,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // ignore if transition is skipped
        });
    } else {
      commit();
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      className="inline-flex h-9 items-center gap-2 rounded-full border border-border-strong bg-bg-elevated/70 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary transition-colors duration-200 hover:border-accent hover:text-text-primary"
    >
      {theme === "dark" ? (
        <Sun size={13} className="text-accent" />
      ) : (
        <Moon size={13} className="text-accent" />
      )}
      <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
