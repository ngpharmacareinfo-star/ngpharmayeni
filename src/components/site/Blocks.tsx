import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-brand-gradient px-5 pb-16 pt-24 text-center text-primary-foreground">
      <h1 className="text-4xl font-semibold md:text-5xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">{subtitle}</p>
    </section>
  );
}

export function Section({ children, muted, className = "" }: { children: ReactNode; muted?: boolean; className?: string }) {
  return (
    <section className={`px-5 py-20 ${muted ? "bg-muted" : ""} ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-semibold md:text-4xl">{children}</h2>
      <div className="mx-auto mt-4 h-0.5 w-16 bg-gold" />
      {sub && <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Cta({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <section className="bg-brand-gradient px-5 py-20 text-center text-primary-foreground">
      <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">{text}</p>
      <Link to="/contact" className="mt-8 inline-block rounded-md bg-gold px-8 py-3.5 font-semibold text-foreground transition hover:opacity-90">
        {button}
      </Link>
    </section>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-lg border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">{children}</div>;
}
