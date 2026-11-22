"use client";

import { useState } from "react";
import PaperFrame from "@/components/site/paper-frame";

/**
 * Slider pencapaian — struktur testimonial, isinya fakta terverifikasi
 * dari data/home.js (tanpa kutipan karangan).
 * Skin: kartu kertas + bingkai gambar-tangan.
 */
export default function HighlightSlider({ items }) {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);
  const item = items[index];

  return (
    <section className="container-x py-20 sm:py-28">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <p className="eyebrow mb-4">Sorotan</p>
        <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.15]">
          Pencapaian yang bisa saya pertanggungjawabkan
        </h2>
      </div>

      <figure
        aria-live="polite"
        className="relative isolate mx-auto flex max-w-3xl flex-col items-center px-7 py-12 text-center sm:px-12 sm:py-14"
      >
        <PaperFrame variant={0} fill="var(--paper)" />
        <span aria-hidden="true" className="tape tape-clay" />

        <span
          aria-hidden="true"
          className="relative font-hand text-7xl leading-none text-clay"
        >
          “
        </span>
        <blockquote
          key={index}
          className="relative mt-1 max-w-2xl font-sans text-lg leading-relaxed text-ink motion-safe:animate-[step-in_0.6s_ease-out]"
        >
          {item.quote}
        </blockquote>
        <figcaption className="relative mt-7 flex items-center gap-3">
          <span className="blob grid size-12 place-items-center border-2 border-ink bg-clay-l font-hand text-base font-bold text-clay-d">
            {item.initials}
          </span>
          <span className="text-left">
            <span className="block font-hand text-base font-bold text-ink">
              {item.author}
            </span>
            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-mute">
              {item.role}
            </span>
          </span>
        </figcaption>
      </figure>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Sorotan sebelumnya"
          className="springy hand-border-soft grid size-10 place-items-center bg-paper font-hand text-lg font-bold text-ink2 hover:bg-[#fffdf8] hover:text-clay-d"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {items.map((it, i) => (
            <button
              key={it.author + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${it.author}, ${i + 1} / ${items.length}`}
              className={`h-2 rounded-full border border-[rgb(42_35_32_/_45%)] transition-all duration-300 ${
                i === index ? "w-7 bg-clay" : "w-2 bg-paper-2 hover:bg-clay-l"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Sorotan berikutnya"
          className="springy hand-border-soft grid size-10 place-items-center bg-paper font-hand text-lg font-bold text-ink2 hover:bg-[#fffdf8] hover:text-clay-d"
        >
          →
        </button>
      </div>
    </section>
  );
}
