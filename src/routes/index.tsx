import { createFileRoute, Link } from "@tanstack/react-router";
import { FlaskConical, Sparkles, ClipboardPen, ShieldCheck, GraduationCap, BookOpen } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { Card, Cta, Section, SectionTitle } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NG Pharma & Care - Science-driven Solutions for Health & Care" },
      { name: "description", content: "Pharmaceutical and cosmetic R&D-focused solutions built on trust and evidence." },
      { property: "og:title", content: "NG Pharma & Care - Science-driven Solutions for Health & Care" },
      { property: "og:description", content: "Pharmaceutical and cosmetic R&D-focused solutions built on trust and evidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const icons = [FlaskConical, Sparkles, ClipboardPen, ShieldCheck, GraduationCap, BookOpen];

function Index() {
  const { t } = useLang();
  const h = site.home;
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-70px)] items-center bg-brand-gradient px-5 text-primary-foreground">
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <div className="mb-10 flex flex-wrap items-center gap-5">
              <div className="rounded-2xl bg-background p-4 shadow-lg">
                <img src={site.logo} alt={site.brand} className="h-20 w-auto" />
              </div>
              <p className="max-w-md text-sm font-medium opacity-80">{site.legalName}</p>
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-6xl xl:text-7xl">{t(h.heroTitle)}</h1>
            <p className="mt-6 max-w-2xl text-lg opacity-90 md:text-xl">{t(h.heroText)}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/services" className="rounded-md bg-gold px-8 py-3.5 font-semibold text-foreground hover:opacity-90">{t(h.heroPrimary)}</Link>
              <Link to="/contact" className="rounded-md border-2 border-primary-foreground px-8 py-3.5 font-semibold hover:bg-primary-foreground hover:text-primary">{t(h.heroSecondary)}</Link>
            </div>
          </div>
          <div className="relative">
            <img
              src={site.heroImage}
              alt={t(h.heroImageAlt)}
              className="mx-auto max-h-80 w-full max-w-sm rounded-2xl object-cover shadow-2xl ring-1 ring-primary-foreground/25 lg:max-h-[560px] lg:max-w-none lg:rounded-3xl"
            />
          </div>
        </div>
      </section>

      <Section>
        <SectionTitle sub={t(h.whatText)}>{t(h.whatTitle)}</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.details.map((s, i) => {
            const Icon = icons[i] ?? FlaskConical;
            return (
              <Card key={s.title.en}>
                <Icon className="mb-4 size-10 text-primary" />
                <h3 className="text-2xl font-semibold">{t(s.title)}</h3>
                <p className="mt-2 text-muted-foreground">{t(s.lead)}</p>
              </Card>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="h-auto border-2 border-primary py-3 font-semibold text-primary hover:bg-primary hover:text-primary-foreground"><Link to="/services">{t(h.allServices)}</Link></Button>
        </div>
      </Section>

      <Section muted>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">{t(h.expertiseTitle)}</h2>
            {h.expertiseText.map((p) => <p key={p.en} className="mt-4 text-muted-foreground">{t(p)}</p>)}
            <Link to="/about" className="mt-8 inline-block rounded-md bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-brand-dark">{t(h.expertiseButton)}</Link>
          </div>
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {h.stats.map((s) => (
              <div key={s.id} className="text-center">
                <div className="font-serif text-5xl font-semibold text-primary">{s.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{t(s.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionTitle>{t(h.fieldsTitle)}</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          {h.fields.map((f) => (
            <Card key={f.title.en}>
              <h3 className="text-2xl font-semibold">{t(f.title)}</h3>
              <p className="mt-2 text-muted-foreground">{t(f.text)}</p>
              <Link to="/services" className="mt-4 inline-block font-semibold text-primary">{t(h.learnMore)}</Link>
            </Card>
          ))}
        </div>
      </Section>

      <Cta title={t(h.ctaTitle)} text={t(h.ctaText)} button={t(h.ctaButton)} />
    </>
  );
}
