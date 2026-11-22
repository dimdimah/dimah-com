import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * primitives kertas — tombol & tag gaya cityrt.com:
 * bingkai tangan, isi clay/kertas, teks Pangolin untuk tombol utama,
 * plus hover "springy" (lompat + miring).
 */

const BASE =
  "springy inline-flex items-center justify-center gap-2 whitespace-nowrap select-none";

const VARIANTS = {
  // clay pekat + tinta — tombol utama, teks tulis-tangan
  primary: cn(
    "hand-border bg-brand text-[#fff7ee] font-hand font-bold text-[17px] leading-none",
    "px-6 py-3 pb-2.5 hover:bg-[#a24f34]"
  ),
  // kertas + tinta tipis — tombol sekunder
  ghost: cn(
    "hand-border-soft bg-paper text-ink font-sans font-semibold text-[13px]",
    "px-5 py-3 hover:bg-[#fffdf8]"
  ),
  // bingkai sangat tipis, tanpa bayangan
  quiet: cn(
    "torn-sm border border-[rgb(42_35_32_/_32%)] bg-paper text-ink2",
    "font-sans font-semibold text-[13px] px-4 py-2.5 hover:bg-[#fffdf8]"
  ),
};

/**
 * @param {"primary"|"ghost"|"quiet"} variant
 * @param {string} [href] — kalau ada, dirender sebagai <Link>
 */
export default function Btn({
  children,
  variant = "primary",
  href,
  className,
  ...props
}) {
  const cls = cn(BASE, VARIANTS[variant], className);

  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

/** Label kecil bergaya kertas (pengganti pill mono). */
export function Tag({ children, tone = "olive", className }) {
  const tones = {
    olive: "text-[#4f7f34]",
    clay: "text-[#b35a3c]",
    mute: "text-mute",
    ink: "text-ink2",
  };

  return (
    <span
      className={cn(
        "torn-sm inline-flex items-center gap-1.5 border border-[rgb(42_35_32_/_45%)]",
        "bg-[#fffdf8] px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.1em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Titik status berdenyut (khas "tersedia untuk peluang"). */
export function StatusDot({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-2 shrink-0 rounded-full bg-good ring-2 ring-[#4f7f34]/25",
        "animate-pulse",
        className
      )}
    />
  );
}
