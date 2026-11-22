"use client";

import { useEffect, useState } from "react";
import PaperFrame from "@/components/site/paper-frame";
import { Tag } from "@/components/site/paper-ui";

const STEP_MS = 5200;

/**
 * Auto-advance step accordion + counter STEP 01/04 + progress bar (5.2s).
 * Skin: panel kertas bergambar-tangan, progres clay diarsir.
 */
export default function JourneySteps({ id, eyebrow, title, lead, items }) {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(
      () => setActive((a) => (a + 1) % items.length),
      STEP_MS
    );
    return () => clearTimeout(t);
  }, [active, reduced, items.length]);

  const item = items[active];

  return (
    <section id={id} className="container-x scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.15]">
          {title}
        </h2>
        {lead ? (
          <p className="mt-4 font-sans text-sm leading-relaxed text-ink2">
            {lead}
          </p>
        ) : null}
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {/* Left: step list */}
        <ol className="flex flex-col gap-3">
          {items.map((it, i) => {
            const isActive = i === active;
            return (
              <li key={it.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`springy w-full border px-5 py-4 text-left transition-colors duration-300 ${
                    isActive
                      ? "hand-border-soft bg-paper shadow-[3px_4px_0_rgb(42_35_32_/_10%)]"
                      : "torn border-[rgb(42_35_32_/_22%)] bg-transparent hover:bg-paper/70"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`num text-xs ${
                        isActive ? "text-clay-d" : "text-mute"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-sans text-sm font-semibold ${
                        isActive ? "text-ink" : "text-ink2"
                      }`}
                    >
                      {it.title}
                    </span>
                  </span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="mt-2 block pl-7 font-sans text-xs leading-relaxed text-ink2">
                        {it.description}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Right: visual panel */}
        <div className="relative isolate flex min-h-[320px] flex-col p-7 sm:p-9">
          <PaperFrame variant={2} fill="var(--paper)" />
          <span aria-hidden="true" className="tape tape-r" />

          <div className="relative flex items-center justify-between font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">
            <span>
              Step{" "}
              <span className="text-ink">
                {String(active + 1).padStart(2, "0")}
              </span>{" "}
              / {String(items.length).padStart(2, "0")}
            </span>
            <span className="text-[#4f7f34]">{item.kicker || "Live"}</span>
          </div>

          {/* Progress bar (hatch clay) */}
          <div className="relative mt-3 h-2.5 w-full overflow-hidden rounded-torn-sm border border-[rgb(42_35_32_/_45%)] bg-paper-2">
            <span
              key={active}
              className="hatch absolute inset-y-0 left-0 origin-left bg-clay motion-safe:animate-[step-fill_var(--step)_linear_forwards]"
              style={{
                "--step": `${STEP_MS}ms`,
                width: "100%",
              }}
            />
          </div>

          <div
            key={active}
            className="relative mt-auto pt-8 motion-safe:animate-[step-in_0.6s_ease-out]"
          >
            <span
              aria-hidden="true"
              className="absolute -bottom-6 right-0 select-none font-hand text-[clamp(6rem,14vw,11rem)] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--line)]"
            >
              {String(active + 1).padStart(2, "0")}
            </span>
            <p className="eyebrow mb-3">{item.kicker || "Tahap"}</p>
            <h3 className="relative max-w-[20ch] font-hand text-2xl font-bold leading-tight">
              {item.heading || item.title}
            </h3>
            <p className="relative mt-3 max-w-md font-sans text-sm leading-relaxed text-ink2">
              {item.panelText || item.description}
            </p>
            {item.tags?.length ? (
              <div className="relative mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Tag key={tag} tone="ink">
                    {tag}
                  </Tag>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
