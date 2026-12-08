import { describe, expect, it } from "vitest";
import { getContactReturnUrl } from "../lib/contact-return";

describe("FormSubmit return destination", () => {
  it("returns to the site's thank-you page after submission", () => {
    expect(getContactReturnUrl("https://www.ngpharmacare.com")).toBe(
      "https://www.ngpharmacare.com/thank-you",
    );
  });
  it("keeps the current origin in preview instead of redirecting to another site", () => {
    expect(getContactReturnUrl("http://localhost:8080")).toBe(
      "http://localhost:8080/thank-you",
    );
  });
});