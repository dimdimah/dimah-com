import Btn, { Tag } from "@/components/site/paper-ui";
import PaperFrame from "@/components/site/paper-frame";

export const metadata = {
  title: "Blog — D. Luthfi Aulia Rohman",
  description:
    "Catatan teknis seputar IT support, troubleshooting, dan pengembangan web.",
};

export default function BlogPage() {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="relative isolate mx-auto max-w-3xl px-7 py-14 text-center sm:px-14 sm:py-16">
        <PaperFrame variant={1} fill="var(--paper)" />
        <span aria-hidden="true" className="tape tape-clay" />

        <div className="relative">
          <p className="eyebrow mb-4">Insight</p>
          <h1 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.15]">
            Catatan teknis sedang disiapkan.
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-sans text-sm leading-relaxed text-ink2">
            Artikel seputar troubleshooting hardware &amp; jaringan, serta
            pengembangan web akan dimuat di sini. Kembali lagi nanti.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Btn href="/" variant="primary">
              Kembali ke overview →
            </Btn>
            <Btn href="/contact" variant="ghost">
              Hubungi saya
            </Btn>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <Tag tone="olive">Hardware &amp; jaringan</Tag>
            <Tag tone="clay">Troubleshooting</Tag>
            <Tag tone="ink">Web development</Tag>
          </div>
        </div>
      </div>
    </section>
  );
}
