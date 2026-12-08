import { Link } from "@tanstack/react-router";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  const f = site.footer;
  return (
    <footer className="bg-foreground text-background/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h4 className="mb-3 text-xl text-background">{site.brand}</h4>
          <p className="text-sm">{t(site.tagline)}</p>
          <p className="mt-3 text-xs opacity-70">{site.legalName}</p>
        </div>
        <div>
          <h5 className="mb-3 font-semibold text-background">{t(f.quickLinks)}</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-gold">{t(site.nav.about)}</Link></li>
            <li><Link to="/services" className="hover:text-gold">{t(site.nav.services)}</Link></li>
            <li><Link to="/contact" className="hover:text-gold">{t(site.nav.contact)}</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 font-semibold text-background">{t(f.contactInfo)}</h5>
          <ul className="space-y-2 text-sm">
            <li>{t(f.email)}: {site.contact.email}</li>
            <li className="pt-1">{t(f.address)}</li>
            {site.contact.addressLines.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>
      <p className="border-t border-background/10 py-5 text-center text-xs">{t(f.rights)}</p>
    </footer>
  );
}
