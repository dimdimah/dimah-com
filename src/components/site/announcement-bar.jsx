import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="relative z-50 border-b border-dashed border-[rgb(42_35_32_/_28%)] bg-manilla/60">
      <div className="container-x flex h-9 items-center justify-center gap-3 font-sans text-[11px] font-semibold text-ink2 sm:text-xs">
        <span className="hidden sm:inline">
          Terbuka untuk peluang IT Support / Programmer.
        </span>
        <Link
          href="/contact"
          className="squiggle text-clay-d transition-colors hover:text-clay"
        >
          Hubungi saya →
        </Link>
      </div>
    </div>
  );
}
