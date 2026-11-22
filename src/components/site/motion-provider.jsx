"use client";

import { useEffect } from "react";
import { animate } from "motion";

/**
 * Scroll-reveal: fade + slide-up setiap elemen [data-reveal] saat masuk
 * viewport. Memakai `motion` (motion.dev) `animate` di balik IntersectionObserver
 * agar kompatibel dengan server components (tanpa membungkus tiap section).
 */
export default function MotionProvider({ children }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;

    const ease = [0.22, 1, 0.36, 1];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          animate(
            el,
            { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0)"] },
            { duration: 0.7, ease }
          );
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.willChange = "opacity, transform";
      io.observe(el);
    });

    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.willChange = "";
      });
    };
  }, []);

  return children;
}