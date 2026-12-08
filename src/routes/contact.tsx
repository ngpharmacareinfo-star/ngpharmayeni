import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MapPin, Mail } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";
import { getContactReturnUrl } from "@/lib/contact-return";
import { Button } from "@/components/ui/button";
import { PageHeader, Section, SectionTitle } from "@/components/site/Blocks";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - NG Pharma & Care" },
      { name: "description", content: "Get in touch with the NG Pharma & Care team of experts." },
      { property: "og:title", content: "Contact - NG Pharma & Care" },
      { property: "og:description", content: "Get in touch with the NG Pharma & Care team of experts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const input = "w-full rounded-md border bg-background px-4 py-2.5 outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20";

function Contact() {
  const { t } = useLang();
  const [returnUrl, setReturnUrl] = useState("");
  useEffect(() => {
    setReturnUrl(getContactReturnUrl(window.location.origin));
  }, []);
  const c = site.contactPage;
  const f = c.fields;
  const l = c.labels;
  const info = site.contact;
  return (
    <>
      <PageHeader title={t(c.title)} subtitle={t(c.subtitle)} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="text-3xl font-semibold">{t(c.formTitle)}</h2>
            <p className="mt-2 text-muted-foreground">{t(c.formIntro)}</p>
            <form action={`https://formsubmit.co/${site.formEmail}`} method="POST" className="mt-8 space-y-5">
              <input type="hidden" name="_subject" value="New Contact from NG Pharma Website" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="box" />
              <input type="hidden" name="_next" value={returnUrl} />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">{t(f.firstName)}<input name="firstName" required className={`${input} mt-1.5`} /></label>
                <label className="block text-sm font-medium">{t(f.lastName)}<input name="lastName" required className={`${input} mt-1.5`} /></label>
                <label className="block text-sm font-medium">{t(f.email)}<input type="email" name="email" required className={`${input} mt-1.5`} /></label>
                <label className="block text-sm font-medium">{t(f.phone)}<input type="tel" name="phone" className={`${input} mt-1.5`} /></label>
              </div>
              <label className="block text-sm font-medium">{t(f.company)}<input name="company" className={`${input} mt-1.5`} /></label>
              <label className="block text-sm font-medium">{t(f.subject)}
                <select name="subject" required defaultValue="" className={`${input} mt-1.5`}>
                  <option value="" disabled>{t(c.subjectPlaceholder)}</option>
                  {c.subjects.map((s) => <option key={s.en} value={s.en}>{t(s)}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium">{t(f.message)}<textarea name="message" required rows={6} className={`${input} mt-1.5`} /></label>
              <label className="flex gap-2 text-sm"><input type="checkbox" name="privacy" required className="mt-1" />{t(f.consent)}</label>
              <Button type="submit" size="lg" disabled={!returnUrl} className="h-auto py-3.5 font-semibold">{t(c.send)}</Button>
            </form>
          </div>
          <aside className="space-y-6 rounded-lg bg-muted p-8">
            <h3 className="text-2xl font-semibold">{t(c.infoTitle)}</h3>
            <div className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" /><div><h4 className="font-semibold">{t(l.address)}</h4>{info.addressLines.map((a) => <p key={a} className="text-sm text-muted-foreground">{a}</p>)}<p className="mt-1 text-sm text-muted-foreground italic">{t(info.addressNote)}</p></div></div>
            <div className="flex gap-3"><Mail className="size-5 shrink-0 text-primary" /><div className="text-sm text-muted-foreground"><h4 className="text-base font-semibold text-foreground">{t(l.email)}</h4><p>{info.email}</p></div></div>
          </aside>
        </div>
      </Section>
      <Section muted>
        <SectionTitle>{t(c.faqTitle)}</SectionTitle>
        <Accordion type="single" collapsible className="mx-auto max-w-3xl">
          {c.faqs.map((q) => (
            <AccordionItem key={q.q.en} value={q.q.en}>
              <AccordionTrigger className="text-left text-base font-semibold">{t(q.q)}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{t(q.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </>
  );
}
