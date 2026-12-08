import { describe, expect, it } from "vitest";
import { site } from "../content/site";

describe("Production model: no own GMP manufacturing facility", () => {
  const drivesText = site.about.drives.flatMap((d) => [d.text.en, d.text.tr]);

  it("never claims the company owns GMP facilities", () => {
    for (const text of drivesText) {
      expect(text).not.toContain("GMP-compliant facilities");
      expect(text).not.toContain("GMP uyumlu tesislerimiz");
    }
  });

  it("FAQ states the company has no own manufacturing facility", () => {
    const faq = site.contactPage.faqs.find(
      (f) => f.q.tr === "Kendi üretim tesisiniz var mı?",
    );
    expect(faq).toBeDefined();
    expect(faq!.a.tr).toContain("Kendi üretim tesisimiz bulunmuyor");
    expect(faq!.a.en).toContain("GMP-compliant contract manufacturers");
  });

  it("keeps the old minimum-order-quantity manufacturing claim out", () => {
    const joined = site.contactPage.faqs.flatMap((f) => [f.q.en, f.q.tr, f.a.en, f.a.tr]);
    for (const text of joined) {
      expect(text).not.toContain("minimum order quantity");
      expect(text).not.toContain("Minimum sipariş miktarı");
    }
  });
});
