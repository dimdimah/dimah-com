import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { experienceData } from "@/data/home";
import PaperFrame from "@/components/site/paper-frame";
import Btn, { Tag } from "@/components/site/paper-ui";

export async function generateStaticParams() {
  return experienceData.map((exp) => ({
    id: exp.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const exp = experienceData.find((item) => item.id === id);
  if (!exp) return { title: "Experience Not Found" };
  return {
    title: `${exp.institution} — ${exp.position}`,
    description: `${exp.position} at ${exp.institution}`,
  };
}

const Page = async ({ params }) => {
  const { id } = await params;
  const exp = experienceData.find((item) => item.id === id);

  if (!exp) {
    notFound();
  }

  return (
    <article>
      {/* Back button */}
      <Link
        href="/"
        className="group springy mb-8 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-mute transition-colors hover:text-clay-d"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        <span>Kembali ke Beranda</span>
      </Link>

      <Tag tone="clay">{exp.type}</Tag>
      <h1 className="mt-4 font-hand text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight text-ink">
        {exp.institution}
      </h1>
      <div className="mt-3 flex flex-row flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs text-ink2">
        <span className="font-semibold">{exp.position}</span>
        <span className="h-1 w-1 rotate-12 rounded-full bg-[rgb(42_35_32_/_40%)]" />
        <span className="num text-mute">{exp.duration}</span>
      </div>

      {/* Responsibilities */}
      {exp.responsibilities && (
        <div className="mt-10 border-t border-dashed border-[rgb(42_35_32_/_30%)] pt-6">
          <p className="eyebrow mb-4">Responsibilities &amp; Scope</p>
          <ul className="space-y-2.5">
            {exp.responsibilities.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-xs leading-relaxed text-ink2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tools & Tech */}
      {exp.tools && (
        <div className="mt-10 border-t border-dashed border-[rgb(42_35_32_/_30%)] pt-6">
          <p className="eyebrow mb-4">Tools &amp; Technologies</p>
          <div className="flex flex-row flex-wrap gap-1.5">
            {exp.tools.map((tool, i) => (
              <Tag key={i} tone="ink">
                {tool}
              </Tag>
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      {exp.achievements && (
        <div className="mt-10 border-t border-dashed border-[rgb(42_35_32_/_30%)] pt-6">
          <p className="eyebrow mb-4">Key Achievements</p>
          <ul className="space-y-2.5">
            {exp.achievements.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-xs leading-relaxed text-ink2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4f7f34]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA */}
      <div className="relative isolate mt-12 p-7">
        <PaperFrame variant={0} fill="var(--paper)" />
        <span aria-hidden="true" className="tape tape-clay" />
        <div className="relative">
          <p className="font-hand text-lg font-bold text-ink">
            Butuh peran seperti ini di timmu?
          </p>
          <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink2">
            Saya terbuka untuk peluang IT Support, Sysadmin, dan pengembangan
            web.
          </p>
          <Btn href="/contact" variant="primary" className="mt-5">
            Diskusikan peluangnya →
          </Btn>
        </div>
      </div>
    </article>
  );
};

export default Page;
