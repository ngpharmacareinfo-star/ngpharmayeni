import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n";

const links = [
  { to: "/", label: site.nav.home },
  { to: "/about", label: site.nav.about },
  { to: "/services", label: site.nav.services },
  { to: "/contact", label: site.nav.contact },
] as const;

export function Header() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/95 shadow-xs backdrop-blur">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={site.logo} alt={site.brand} className="h-11 w-auto" />
          <span className="font-serif text-[11px] font-semibold leading-tight text-primary sm:text-sm md:text-base">
            {t(site.brandSuffix)}
          </span>
        </Link>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[70px] flex-col gap-4 border-b bg-background p-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0`}>
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary [&.active]:text-primary">
              {t(l.label)}
            </Link>
          ))}
          <div className="flex gap-1">
            {(["en", "tr"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)}
                className={`rounded px-2.5 py-1 text-xs font-semibold ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
