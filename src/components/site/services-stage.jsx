"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import PaperFrame from "@/components/site/paper-frame";

/**
 * Pinned horizontal card stage: section N*110svh, inner sticky h-100dvh,
 * <ol> digeser horizontal sesuai progress scroll.
 * Skin: kartu kertas bergambar-tangan (cityrt) menggantikan glow ungu.
 */
export default function ServicesStage({ id, eyebrow, title, lead, items }) {
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(Math.max(-rect.top / total, 0), 1);
      setIndex(p * (items.length - 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length]);

  const activeIndex = Math.round(index);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative z-10 scroll-mt-20"
      style={{ height: `${items.length * 110}svh` }}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden pb-6 pt-24 lg:pb-8 lg:pt-28">
        <div className="container-x grid flex-1 lg:grid-cols-2">
          <div className="hidden lg:block" />
          <div className="flex min-w-0 flex-col">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h2 className="max-w-[18ch] text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.15]">
              {title}
            </h2>
            <p className="mt-4 hidden max-w-md font-sans text-sm leading-relaxed text-ink2 sm:block">
              {lead}
            </p>

            <div className="min-h-[120px] flex-1 lg:hidden" />

            <div className="[--card:80vw] sm:[--card:320px] lg:mt-auto">
              <ol
                className="flex gap-5 transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{
                  transform: `translateX(calc(${-index} * (var(--card) + 1.25rem)))`,
                }}
              >
                {items.map((item, i) => (
                  <li
                    key={item.title}
                    className="w-[var(--card)] shrink-0 transition-[opacity,transform] duration-700"
                    style={{
                      opacity: i === activeIndex ? 1 : 0.4,
                      transform:
                        i === activeIndex ? "translateY(0)" : "translateY(8px)",
                    }}
                  >
                    <TiltCard item={item} index={i} />
                  </li>
                ))}
              </ol>
            </div>

            {/* Step indicator */}
            <div className="mt-6 flex items-center gap-4">
              <span className="num text-xs text-mute">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <div className="h-2 flex-1 rounded-torn-sm border border-[rgb(42_35_32_/_45%)] bg-paper-2">
                <div
                  className="hatch h-full origin-left rounded-torn-sm bg-clay transition-transform duration-700"
                  style={{
                    transform: `scaleX(${
                      items.length > 1 ? index / (items.length - 1) : 1
                    })`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TiltCard({ item, index }) {
  return (
    <div className="group springy relative isolate flex h-[clamp(245px,40dvh,410px)] flex-col p-6 sm:p-7">
      <PaperFrame variant={index % 3} fill="var(--paper)" />

      <span className="flex items-start justify-between">
        <Icon
          name={item.icon}
          className="size-12 text-ink/70 transition-colors duration-500 group-hover:text-clay-d"
        />
        <span className="num text-xs text-mute">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>

      <span className="mt-auto block font-hand text-2xl font-bold leading-tight">
        {item.title}
      </span>
      <span className="mt-2 block font-sans text-xs leading-relaxed text-ink2">
        {item.description}
      </span>
    </div>
  );
}
