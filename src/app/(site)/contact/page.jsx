import Link from "next/link";
import ContactForm from "@/components/site/contact-form";
import { socialLinks } from "@/data/social";
import { profileData } from "@/data/home";
import PaperFrame from "@/components/site/paper-frame";
import { StatusDot, Tag } from "@/components/site/paper-ui";

export const metadata = {
  title: "Kontak — D. Luthfi Aulia Rohman",
  description:
    "Hubungi D. Luthfi Aulia Rohman untuk peluang IT Support, System Administration, atau proyek pengembangan web.",
};

export default function ContactPage() {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">Ayo ngobrol</p>
          <h1 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.15]">
            Siap beralih dari perencanaan ke eksekusi?
          </h1>
          <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-ink2">
            Ceritakan kebutuhan timmu — saya akan membalas dengan jujur soal
            apa yang bisa saya kerjakan dan kapan bisa mulai. Biasanya dibalas
            dalam 1–2 hari kerja.
          </p>

          <div className="mt-8 flex items-center gap-3 font-sans text-xs font-semibold text-mute">
            <StatusDot />
            Tersedia untuk peluang baru
          </div>

          {/* Direct channels */}
          <ul className="mt-10 flex flex-col gap-3">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="springy group hand-border-soft flex items-center gap-3 bg-paper px-5 py-3.5 font-sans text-sm font-medium text-ink2 transition-colors hover:bg-[#fffdf8] hover:text-clay-d"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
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
                  <span className="truncate">{item.username}</span>
                  <span
                    aria-hidden="true"
                    className="ml-auto text-ink/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-clay-d"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8">
            <Tag tone="mute">{profileData.location}</Tag>
          </p>
        </div>

        <div className="relative isolate p-7 sm:p-10">
          <PaperFrame variant={2} fill="var(--paper)" />
          <span aria-hidden="true" className="tape tape-l" />
          <div className="relative">
            <ContactForm compact />
          </div>
        </div>
      </div>
    </section>
  );
}
