import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleCheck, ArrowLeft } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { Section } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: site.thankYou.metaTitle.en },
      { name: "description", content: site.thankYou.metaDescription.en },
      { property: "og:title", content: site.thankYou.metaTitle.en },
      { property: "og:description", content: site.thankYou.metaDescription.en },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYou,
});

function ThankYou() {
  const { t } = useLang();
  const c = site.thankYou;
  return (
    <Section className="flex min-h-[55vh] items-center">
      <div className="mx-auto max-w-2xl text-center">
        <CircleCheck className="mx-auto size-16 text-primary" aria-hidden="true" />
        <h1 className="mt-6 text-4xl font-semibold md:text-5xl">{t(c.title)}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{t(c.message)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link to="/"><ArrowLeft />{t(c.home)}</Link></Button>
          <Button asChild variant="outline" size="lg"><Link to="/contact">{t(c.contact)}</Link></Button>
        </div>
      </div>
    </Section>
  );
}