"use client";

import { useRef } from "react";
import Link from "next/link";
import { useMagnetic } from "@/hooks/useMagnetic";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  href,
  onClick,
  children,
  className = "",
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref, { strength: 0.25, duration: 0.35 });

  if (href) {
    const isExternal = href.startsWith("http") || href.endsWith(".pdf");
    if (isExternal) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={`inline-flex items-center justify-center will-change-transform ${className}`}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        className={`inline-flex items-center justify-center will-change-transform ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
    >
      {children}
    </button>
  );
}
