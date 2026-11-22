"use client";

import { useEffect, useState } from "react";

/**
 * Preloader kertas: counter 0→100, isian clay (diarsir), lalu fade out.
 * Otomatis disembunyikan untuk prefers-reduced-motion dan di-unmount selesai.
 */
export default function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      return;
    }
    const t = setTimeout(() => setGone(true), 2400);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className="preloader pointer-events-none fixed inset-0 z-[100] flex items-end justify-between bg-paper-2 p-5 sm:p-10"
    >
      <p className="select-none font-hand text-[18vw] font-bold leading-[0.85] tracking-tight text-ink/[0.07]">
        dimah
      </p>
      <div className="hand-border relative flex h-56 w-36 shrink-0 flex-col justify-between overflow-hidden bg-paper p-3 sm:h-72 sm:w-44">
        <div className="preloader-fill hatch absolute inset-0 bg-clay/85" />
        <span className="preloader-count relative font-hand text-3xl font-bold text-ink" />
        <span className="relative font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ink2">
          Loading…
        </span>
      </div>
    </div>
  );
}
