import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { Card, Cta, PageHeader, Section, SectionTitle } from "@/components/site/Blocks";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us - NG Pharma & Care" },
      { name: "description", content: "Our story, mission, vision and expert team in pharmaceutical and cosmetic innovation." },
      { property: "og:title", content: "About Us - NG Pharma & Care" },
      { property: "og:description", content: "Our story, mission, vision and expert team in pharmaceutical and cosmetic innovation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useLang();
  const a = site.about;
  return (
    <>
      <PageHeader title={t(a.title)} subtitle={t(a.subtitle)} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold md:text-4xl">{t(a.storyTitle)}</h2>
          {a.story.map((p) => <p key={p.en} className="mt-4 text-muted-foreground">{t(p)}</p>)}
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {a.pillars.map((p) => (
            <Card key={p.title.en}>
              <h3 className="text-2xl font-semibold text-primary">{t(p.title)}</h3>
              <p className="mt-3 text-muted-foreground">{t(p.text)}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionTitle>{t(a.drivesTitle)}</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          {a.drives.map((d) => (
            <Card key={d.title.en}>
              <h4 className="text-xl font-semibold">{t(d.title)}</h4>
              <p className="mt-2 text-muted-foreground">{t(d.text)}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionTitle sub={t(a.teamText)}>{t(a.teamTitle)}</SectionTitle>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {a.team.map((m) => (
            <Card key={m.name}>
              <div className="flex flex-col items-center text-center">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="aspect-[3/4] w-40 rounded-lg object-cover shadow-sm"
                />
                <h4 className="mt-5 text-xl font-semibold">{m.name}</h4>
                <p className="mt-1 text-sm font-semibold text-gold">{t(m.role)}</p>
              </div>
              <div className="mt-4">
                {m.bio.map((p) => (
                  <p key={p.en} className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t(p)}
                  </p>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionTitle sub={t(a.guidelineText)}>{t(a.certTitle)}</SectionTitle>
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {a.certs.map((c) => (
            <div key={c.name.en} className="text-center">
              <BadgeCheck className="mx-auto size-12 text-primary" />
              <h4 className="mt-3 text-xl font-semibold">{t(c.name)}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{t(c.text)}</p>
            </div>
          ))}
        </div>
      </Section>
      <Cta title={t(a.ctaTitle)} text={t(a.ctaText)} button={t(a.ctaButton)} />
    </>
  );
}
