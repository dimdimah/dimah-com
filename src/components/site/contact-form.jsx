"use client";

import { useState } from "react";
import { toast } from "sonner";
import Btn from "@/components/site/paper-ui";

const TOPICS = [
  "IT Support / Sysadmin",
  "Pengembangan Web",
  "Kolaborasi Lainnya",
];

export default function ContactForm({ compact = false }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: `[${topic}]\n${formData.message}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Gagal mengirim pesan.");
        return;
      }
      toast.success("Pesan berhasil dikirim!", {
        description: "Terima kasih, saya akan menghubungi Anda segera.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error("Gagal mengirim pesan.", {
        description: "Terjadi kesalahan jaringan. Coba lagi.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full hand-border-soft bg-[#fffdf8] px-4 py-3 font-sans text-sm text-ink placeholder:text-mute outline-none transition-all focus:border-clay focus:bg-paper focus:shadow-[0_0_0_3px_rgb(217_119_87_/_25%)]";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <fieldset>
        <legend className="eyebrow">Apa yang ingin kamu kerjakan?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`springy torn-sm border px-4 py-2 font-sans text-xs font-semibold transition-colors ${
                topic === t
                  ? "border-ink bg-clay text-[#fff7ee] shadow-[2px_3px_0_rgb(42_35_32_/_25%)]"
                  : "border-[rgb(42_35_32_/_32%)] bg-paper text-ink2 hover:bg-[#fffdf8] hover:text-clay-d"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="eyebrow">Nama kamu</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Nama lengkap"
            className={inputCls}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="eyebrow">Alamat email kamu</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="nama@email.com"
            className={inputCls}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="eyebrow">Detail proyek</span>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={compact ? 4 : 5}
          placeholder="Ceritakan singkat kebutuhan atau posisi yang kamu tawarkan…"
          className={`${inputCls} min-h-32 resize-y`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <Btn
          type="submit"
          variant="primary"
          disabled={loading}
          className="disabled:opacity-55"
        >
          {loading ? "Mengirim…" : "Kirim pesan"} →
        </Btn>
        <span className="eyebrow">Biasanya dibalas dalam 1–2 hari kerja.</span>
      </div>
    </form>
  );
}
