"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

export function FooterSection() {
  const [localTime, setLocalTime] = useState<string>("");
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        setYear(now.getFullYear());
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("IST");
      }
    };

    const raf = requestAnimationFrame(update);
    const timer = setInterval(update, 30000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle py-8">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
          © {year} {SITE_CONFIG.name}
        </p>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
            {SITE_CONFIG.location} · {localTime || "IST"}
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary transition-colors duration-200 hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp
              size={13}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
