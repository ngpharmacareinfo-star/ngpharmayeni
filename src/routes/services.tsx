import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { Cta, PageHeader, Section, SectionTitle } from "@/components/site/Blocks";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services - NG Pharma & Care" },
      { name: "description", content: "Scientific R&D, cosmetic product development, project consulting, regulatory documentation, training and digital products." },
      { property: "og:title", content: "Services - NG Pharma & Care" },
      { property: "og:description", content: "Scientific R&D, cosmetic product development, project consulting, regulatory documentation, training and digital products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  const { t } = useLang();
  const s = site.services;
  return (
    <>
      <PageHeader title={t(s.title)} subtitle={t(s.subtitle)} />
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">{t(s.introTitle)}</h2>
          <p className="mt-4 text-muted-foreground">{t(s.introText)}</p>
        </div>
      </Section>
      {s.details.map((d, i) => (
        <Section key={d.title.en} muted={i % 2 === 0}>
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-5xl font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="text-3xl font-semibold md:text-4xl">{t(d.title)}</h2>
          </div>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{t(d.lead)}</p>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.items.map((it) => (
              <li key={it.en} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" />{t(it)}</li>
            ))}
          </ul>
        </Section>
      ))}
      <Section muted>
        <SectionTitle>{t(s.processTitle)}</SectionTitle>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {s.process.map((p, i) => (
            <div key={p.title.en} className="text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary font-serif text-2xl font-semibold text-primary-foreground">{i + 1}</div>
              <h4 className="mt-4 text-xl font-semibold">{t(p.title)}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{t(p.text)}</p>
            </div>
          ))}
        </div>
      </Section>
      <Cta title={t(s.ctaTitle)} text={t(s.ctaText)} button={t(s.ctaButton)} />
    </>
  );
}
