"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  FileText,
  Loader2,
  Presentation,
} from "lucide-react";
import { toast } from "sonner";
import Btn from "@/components/site/paper-ui";
import { cn } from "@/lib/utils";

/**
 * Menu unduh portofolio — PDF (A4) atau PowerPoint (.pptx).
 * Library berat (jspdf + pptxgenjs) diimpor dinamis saat klik,
 * jadi tidak masuk bundle awal halaman.
 *
 * @param {"up"|"down"} direction — arah menu terbuka. Pakai "up"
 *   di hero yang mepet tepi bawah layar / di dalam overflow-hidden.
 */
export default function ExportMenu({ direction = "down", className }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(null); // "pdf" | "pptx" | null
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function handleExport(kind) {
    if (busy) return;
    setOpen(false);
    setBusy(kind);
    try {
      const mod = await import("@/lib/portfolio-export");
      if (kind === "pdf") {
        await mod.exportPortfolioPDF();
      } else {
        await mod.exportPortfolioPPT();
      }
      toast.success(
        kind === "pdf"
          ? "PDF portofolio berhasil diunduh."
          : "PowerPoint portofolio berhasil diunduh."
      );
    } catch (error) {
      console.error(error);
      toast.error("Gagal membuat file portofolio. Coba lagi ya.");
    } finally {
      setBusy(null);
    }
  }

  const items = [
    {
      kind: "pdf",
      label: "Unduh PDF",
      desc: "Dokumen A4 — siap kirim via email / WhatsApp",
      Icon: FileText,
    },
    {
      kind: "pptx",
      label: "Unduh PowerPoint",
      desc: "Slide .pptx 16:9 — bisa dipresentasikan",
      Icon: Presentation,
    },
  ];

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <Btn
        variant="ghost"
        onClick={() => setOpen((value) => !value)}
        disabled={busy !== null}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {busy ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : null}
        {busy ? "Menyiapkan…" : "Unduh Portofolio"}
        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-300",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </Btn>

      {open ? (
        <div
          role="menu"
          aria-label="Format unduhan portofolio"
          className={cn(
            "hand-border-soft absolute left-0 z-50 w-72 bg-paper p-2 shadow-[4px_5px_0_rgb(42_35_32_/_12%)]",
            direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
          )}
        >
          {items.map(({ kind, label, desc, Icon }) => (
            <button
              key={kind}
              type="button"
              role="menuitem"
              onClick={() => handleExport(kind)}
              disabled={busy !== null}
              className="springy flex w-full items-start gap-3 rounded-torn px-3 py-2.5 text-left transition-colors hover:bg-clay-l/60 disabled:cursor-wait disabled:opacity-60"
            >
              <Icon
                className="mt-0.5 size-5 shrink-0 text-clay-d"
                aria-hidden="true"
              />
              <span>
                <span className="block font-hand text-[17px] font-bold leading-tight text-ink">
                  {label}
                </span>
                <span className="mt-0.5 block font-sans text-[11px] leading-relaxed text-mute">
                  {desc}
                </span>
              </span>
            </button>
          ))}
          <p className="px-3 pb-2 pt-1.5 font-sans text-[11px] leading-relaxed text-mute">
            Berisi profil, keahlian, pengalaman kerja, dan gambar dari tiap
            proyek yang pernah dikerjakan.
          </p>
        </div>
      ) : null}
    </div>
  );
}
