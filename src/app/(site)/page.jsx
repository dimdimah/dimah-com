import Image from "next/image";
import Link from "next/link";
import {
  profileData,
  experienceData,
  projectDatas,
  skillsData,
} from "@/data/home";
import Preloader from "@/components/site/preloader";
import { HeroDoodles } from "@/components/site/paper-doodles";
import ServicesStage from "@/components/site/services-stage";
import Marquee from "@/components/site/marquee";
import JourneySteps from "@/components/site/journey-steps";
import HighlightSlider from "@/components/site/highlight-slider";
import ContactForm from "@/components/site/contact-form";
import ExportMenu from "@/components/site/export-menu";
import PaperFrame from "@/components/site/paper-frame";
import Btn, { Tag, StatusDot } from "@/components/site/paper-ui";

export const metadata = {
  title: "D. Luthfi Aulia Rohman — IT Support & Programmer",
  description:
    "Portofolio teknis D. Luthfi Aulia Rohman — Lulusan S1 Informatika (IPK 3,69 / Cumlaude) berpengalaman di IT Rumah Sakit, troubleshooting hardware/jaringan, serta web development.",
};

const TECH_STACK = [
  ...new Set([
    ...experienceData.flatMap((e) => e.tools || []),
    ...projectDatas.flatMap((p) => p.techstack || []),
  ]),
];

export default function HomePage() {
  const heroStats = [
    {
      value: String(experienceData.length).padStart(2, "0"),
      label: "pengalaman & proyek",
    },
    { value: "3,69", label: "IPK · cumlaude" },
    { value: "01", label: "juara nasional 2024" },
  ];

  const skillItems = skillsData.map((cat) => ({
    title: cat.category,
    icon: cat.icon,
    description: cat.skills.slice(0, 4).join(" · "),
  }));

  const journeyItems = experienceData.map((exp) => ({
    title: `${exp.position} — ${exp.institution}`,
    heading: exp.institution,
    kicker: exp.type,
    description: exp.responsibilities?.[0] || exp.position,
    panelText: exp.responsibilities?.slice(0, 2).join(" ") || "",
    tags: exp.tools || [],
  }));

  const highlights = experienceData
    .filter((e) => e.achievements?.length)
    .map((e) => ({
      quote: e.achievements[0],
      author: e.institution,
      role: `${e.position} · ${e.duration}`,
      initials: e.institution
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase(),
    }));

  const contactFacts = [
    "IPK 3,69 / 4,00 — predikat Cumlaude",
    "Magang IT di RS PKU Aisyiyah Boyolali",
    "Juara 1 Kompetisi Nasional CORISINDO 2024",
  ];

  return (
    <>
      <Preloader />

      {/* ============ HERO ============ */}
      <div className="relative -mt-[117px]">
        {/* Backdrop kertas: tint hangat + doodle bergambar tangan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="sticky top-0 h-[100dvh] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgb(250_249_245_/_95%),rgb(243_237_224_/_0)_62%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_78%,rgb(227_218_204_/_70%),transparent_55%),radial-gradient(ellipse_at_88%_22%,rgb(244_214_200_/_55%),transparent_55%)]" />
            <HeroDoodles />
          </div>
        </div>

        <div className="relative z-10">
          <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[117px] lg:block lg:h-[100svh] lg:min-h-[680px]">
            {/* Watermark */}
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-hand text-[17vw] font-bold leading-none tracking-tight text-ink/[0.06]"
            >
              DIMAH
            </p>

            {/* Centered entrance */}
            <div className="animate-rise container-x relative flex flex-1 flex-col items-center justify-center py-14 text-center lg:absolute lg:inset-0 lg:py-0">
              <p className="eyebrow hand-border-soft mb-7 bg-manilla/70 px-4 py-1.5 text-ink2">
                IT Support · Programmer
              </p>
              <h1 className="text-display max-w-5xl text-ink">
                {profileData.name}
              </h1>
            </div>

            {/* Bottom row: lead + CTAs + stats */}
            <div className="container-x relative grid items-end gap-8 pb-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-[1fr_auto]">
              <div className="max-w-sm">
                <p className="text-legible font-sans text-sm leading-relaxed text-ink2">
                  Lulusan S1 Informatika (IPK 3,69 Cumlaude) dengan pengalaman
                  magang IT di rumah sakit — troubleshooting hardware &amp;
                  jaringan, serta pengembangan web dengan Next.js.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Btn href="/contact" variant="primary">
                    Hubungi Saya →
                  </Btn>
                  <Btn href="#proyek" variant="ghost">
                    Lihat Portofolio
                  </Btn>
                  <ExportMenu direction="up" />
                </div>
              </div>

              <dl className="flex gap-8 sm:gap-12">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="font-hand text-3xl font-bold leading-none tabular-nums text-clay-d sm:text-4xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 max-w-[14ch] font-sans text-[10px] font-semibold uppercase leading-snug tracking-[0.1em] text-mute">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </div>

      {/* ============ KEAHLIAN (pinned stage) ============ */}
      <ServicesStage
        id="keahlian"
        eyebrow="Keahlian"
        title="Yang bisa saya kerjakan untuk timmu"
        lead="Empat kategori keahlian yang saya pakai sehari-hari — dari hardware & jaringan sampai membangun produk digital."
        items={skillItems}
      />

      {/* ============ TECH MARQUEE ============ */}
      <section data-reveal className="py-16 sm:py-20" aria-label="Teknologi">
        <p className="eyebrow mb-8 text-center">
          Teknologi yang saya gunakan
        </p>
        <Marquee duration={45}>
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="flex h-16 w-44 shrink-0 items-center justify-center px-6 font-hand text-base font-bold uppercase tracking-wide text-ink/45 transition-colors duration-300 hover:text-clay-d sm:w-52"
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ============ TENTANG ============ */}
      <section data-reveal className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-[220px_1fr] lg:gap-20">
        <p className="eyebrow lg:pt-2">Tentang saya</p>
        <div className="min-w-0">
          <p className="max-w-3xl text-[clamp(1.25rem,2.4vw,2rem)] font-medium leading-[1.4] tracking-tight text-ink">
            S1 Informatika{" "}
            <span className="squiggle inline-block font-semibold text-[#4f7f34]">
              Cumlaude
            </span>{" "}
            yang terbiasa menangani masalah IT lapangan sekaligus{" "}
            <span className="squiggle inline-block font-semibold text-clay-d">
              menulis kode
            </span>{" "}
            untuk produk digital.
          </p>
          <p className="mt-6 max-w-2xl font-sans text-sm leading-relaxed text-ink2">
            {profileData.description}
          </p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                dt: "Pendidikan",
                dd: `${profileData.institution} · ${profileData.degree}`,
              },
              { dt: "IPK", dd: profileData.ipk },
              { dt: "Domisili", dd: profileData.location },
            ].map((f) => (
              <div
                key={f.dt}
                className="border-t border-dashed border-[rgb(42_35_32_/_35%)] pt-4"
              >
                <dt className="eyebrow">{f.dt}</dt>
                <dd className="mt-2 font-sans text-sm font-medium text-ink2">
                  {f.dd}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============ PENGALAMAN (auto steps) ============ */}
      <JourneySteps
        id="pengalaman"
        eyebrow="Pengalaman"
        title="Live dalam 4 langkah pengalaman."
        lead="Dari kompetisi nasional sampai magang IT di rumah sakit — setiap peran memiliki tanggung jawab yang jelas."
        items={journeyItems}
      />

      {/* ============ PROYEK ============ */}
      <section data-reveal id="proyek" className="container-x scroll-mt-28 py-20 sm:py-28">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="eyebrow mb-4">Proyek</p>
          <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.15]">
            Beberapa proyek yang sudah saya bangun.
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-ink2">
            Implementasi sistem nyata — dari portal rumah sakit sampai
            pengelolaan stok berbasis QR Code.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
          {projectDatas.map((project, i) => (
            <article
              key={project.id}
              className="group springy relative isolate flex min-h-[280px] flex-col p-7 sm:p-9"
            >
              <PaperFrame variant={i % 3} fill="var(--paper)" />

              <div className="flex items-start justify-between gap-4">
                <span className="num text-sm text-mute">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="eyebrow">{project.pub_year}</span>
              </div>

              {project.image ? (
                <div className="torn-sm relative mb-6 mt-5 overflow-hidden border border-[rgb(42_35_32_/_28%)] bg-paper-2">
                  <Image
                    src={project.image}
                    alt={project.nameProject}
                    width={1200}
                    height={750}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              ) : null}

              <div className="mt-auto pt-2">
                <Tag tone="clay">{project.tags?.[0]}</Tag>
                <h3 className="mt-4 text-xl leading-snug">{project.nameProject}</h3>
                <p className="mt-2 font-sans text-xs leading-relaxed text-ink2">
                  {project.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(project.techstack || []).slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="torn-sm border border-[rgb(42_35_32_/_28%)] bg-paper-2 px-2 py-0.5 font-sans text-[10px] font-medium text-ink2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============ TYPOGRAPHIC BAND ============ */}
      <section className="overflow-hidden py-16 sm:py-24" aria-hidden="true">
        <Marquee duration={30}>
          <span className="flex items-center gap-8 pr-8 font-hand text-[clamp(3rem,10vw,9rem)] font-bold uppercase leading-[1.1] tracking-tight">
            dimah luthfi <span className="text-clay">✳</span>
            <span className="text-transparent [-webkit-text-stroke:1.5px_currentColor]">
              IT Support &amp; Programmer
            </span>
            <span className="text-[#4f7f34]">✣</span>
          </span>
        </Marquee>
      </section>

      {/* ============ SOROTAN ============ */}
      <HighlightSlider items={highlights} />

      {/* ============ CTA CARD ============ */}
      <section data-reveal className="container-x py-12">
        <div className="relative isolate grid gap-0 lg:grid-cols-[1.3fr_1fr]">
          <PaperFrame variant={1} fill="var(--paper)" />
          <span aria-hidden="true" className="tape tape-l" />

          <div className="p-8 sm:p-12">
            <p className="eyebrow mb-5">Kontak</p>
            <h2 className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.2]">
              Cocok dengan posisi atau proyekmu? Mari bicarakan detailnya.
            </h2>
            <p className="mt-5 max-w-lg font-sans text-sm text-ink2">
              Saya terbuka untuk peluang IT Support, System Administration, dan
              pengembangan web — full-time, kontrak, atau proyek.
            </p>
            <div className="mt-9">
              <Btn href="/contact" variant="primary">
                Mulai percakapan →
              </Btn>
            </div>
          </div>

          <div className="relative flex flex-col justify-center gap-3 border-t border-dashed border-[rgb(42_35_32_/_30%)] bg-manilla/55 p-8 sm:p-12 lg:border-l lg:border-t-0">
            {contactFacts.map((fact) => (
              <p
                key={fact}
                className="relative flex items-start gap-3 font-sans text-sm font-medium leading-snug text-ink"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 size-4 shrink-0 text-[#4f7f34]"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {fact}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FORM KONTAK ============ */}
      <section data-reveal id="kontak" className="container-x scroll-mt-28 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Ayo ngobrol</p>
            <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.15]">
              Siap beralih dari perencanaan ke eksekusi?
            </h2>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-ink2">
              Ceritakan kebutuhan timmu — saya akan membalas dengan jujur soal
              apa yang bisa saya kerjakan dan kapan bisa mulai.
            </p>
            <div className="mt-8 flex items-center gap-3 font-sans text-xs font-semibold text-mute">
              <StatusDot />
              Tersedia untuk peluang baru
            </div>
            <div className="mt-8 hidden lg:block">
              <Link
                href="/contact"
                className="springy squiggle-ink inline-block font-hand text-lg font-bold text-clay-d hover:text-clay"
              >
                atau buka halaman kontak penuh →
              </Link>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
