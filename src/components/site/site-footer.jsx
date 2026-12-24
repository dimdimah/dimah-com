import Link from "next/link";
import { experienceData, skillsData } from "@/data/home";
import { socialLinks } from "@/data/social";
import Btn, { Tag } from "@/components/site/paper-ui";
import ExportMenu from "@/components/site/export-menu";
import PaperFrame from "@/components/site/paper-frame";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-dashed border-[rgb(42_35_32_/_30%)]">
      {/* Big CTA — kartu kertas + tape */}
      <div className="container-x py-20 sm:py-28">
        <div className="relative isolate mx-auto max-w-3xl">
          <PaperFrame variant={0} fill="var(--paper)" />
          <span aria-hidden="true" className="tape tape-clay" />

          <div className="px-7 py-10 sm:px-11 sm:py-12">
            <p className="eyebrow mb-5">Ayo ngobrol</p>
            <h2 className="squiggle inline-block text-[clamp(1.7rem,3.6vw,2.7rem)] leading-[1.15]">
              Punya posisi atau proyek yang cocok untuk saya?
            </h2>
            <p className="mt-6 max-w-lg font-sans text-sm leading-relaxed text-ink2">
              Terbuka untuk peluang IT Support, System Administration, dan
              pengembangan web. Ceritakan kebutuhanmu — saya biasanya membalas
              dalam 1–2 hari kerja.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn href="/contact" variant="primary">
                Diskusikan peluangnya →
              </Btn>
              <Btn href="/#proyek" variant="ghost">
                Lihat proyek saya
              </Btn>
              <ExportMenu />
            </div>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x border-t border-dashed border-[rgb(42_35_32_/_30%)] py-12">
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4"
        >
          <div>
            <p className="eyebrow">Pengalaman</p>
            <ul className="mt-4 space-y-2.5">
              {experienceData.map((exp) => (
                <li key={exp.id}>
                  <Link
                    href={`/experiences/${exp.id}`}
                    className="springy inline-block font-sans text-xs font-medium text-ink2 hover:-translate-y-0.5 hover:text-clay-d"
                  >
                    {exp.institution}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Keahlian</p>
            <ul className="mt-4 space-y-2.5">
              {skillsData.map((cat) => (
                <li key={cat.category}>
                  <Link
                    href="/#keahlian"
                    className="springy inline-block font-sans text-xs font-medium text-ink2 hover:-translate-y-0.5 hover:text-clay-d"
                  >
                    {cat.category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Jelajahi</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/", label: "Overview" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Kontak" },
                {
                  href: "/it-supp.pdf",
                  label: "CV (PDF)",
                  download: "CV-D-Luthfi-Aulia-Rohman.pdf",
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    download={item.download}
                    className="springy inline-block font-sans text-xs font-medium text-ink2 hover:-translate-y-0.5 hover:text-clay-d"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Kontak langsung</p>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-sans text-xs font-medium text-ink2 transition-colors hover:text-clay-d"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 text-mute transition-colors group-hover:text-clay"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                    <span>{item.username}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="container-x border-t border-dashed border-[rgb(42_35_32_/_30%)] py-5">
        <div className="flex flex-col items-start justify-between gap-3 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-mute sm:flex-row sm:items-center">
          <span>© {year} dimah luthfi — IT Support &amp; Programmer</span>
          <span className="inline-flex items-center gap-2">
            <Tag tone="mute">Jatinom, Klaten, Jawa Tengah</Tag>
          </span>
        </div>
      </div>
    </footer>
  );
}
