"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Btn from "@/components/site/paper-ui";

const NAV_ITEMS = [
  { href: "/#keahlian", label: "Keahlian" },
  { href: "/#proyek", label: "Proyek" },
  { href: "/#pengalaman", label: "Pengalaman" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader({ cvUrl }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-[padding] duration-500 ${
          scrolled ? "px-3 pt-3 sm:px-5" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-6 transition-all duration-500 ${
            scrolled
              ? "hand-border-soft h-16 max-w-6xl bg-paper px-4 shadow-[3px_4px_0_rgb(42_35_32_/_10%)] sm:px-5"
              : "h-20 max-w-[1400px] border border-transparent bg-transparent px-[clamp(16px,4vw,40px)]"
          }`}
        >
          <Link
            href="/"
            className="springy inline-flex shrink-0 items-center gap-2.5 font-hand text-lg font-bold text-ink hover:text-clay-d"
          >
            <span
              aria-hidden="true"
              className="inline-block size-2.5 rounded-full bg-clay ring-2 ring-[rgb(42_35_32_/_55%)]"
            />
            <span>dimah luthfi</span>
          </Link>

          <nav
            aria-label="Main"
            className="hidden items-center gap-1 whitespace-nowrap lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="springy rounded-torn px-3.5 py-2 font-sans text-sm font-semibold text-ink2 transition-colors hover:bg-clay-l/60 hover:text-clay-d"
              >
                {item.label}
              </Link>
            ))}
            <span className="mx-2 hidden h-5 w-px rotate-2 bg-[rgb(42_35_32_/_25%)] sm:block" />
            <Link
              href={cvUrl}
              download="CV-D-Luthfi-Aulia-Rohman.pdf"
              className="springy rounded-torn px-3.5 py-2 font-sans text-sm font-semibold text-ink2 transition-colors hover:bg-clay-l/60 hover:text-clay-d"
            >
              CV
            </Link>
            <Btn href="/contact" variant="primary" className="ml-2 px-5 py-2.5 pb-2 text-[15px]">
              Kontak Saya
            </Btn>
          </nav>

          {/* Compact mobile actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href={cvUrl}
              download="CV-D-Luthfi-Aulia-Rohman.pdf"
              className="springy hand-border-soft bg-paper px-3 py-2 font-sans text-[12px] font-semibold text-ink2 hover:bg-[#fffdf8]"
            >
              CV
            </Link>
            <Btn
              href="/contact"
              variant="primary"
              className="px-4 py-2.5 pb-2 text-[15px]"
            >
              Kontak
            </Btn>
          </div>
        </div>
      </div>
    </header>
  );
}
