import { describe, expect, it } from "vitest";
import { site } from "../content/site";

describe("Owner-confirmed company figures", () => {
  it("shows exactly 10 years of experience", () => {
    expect(site.home.stats.find((s) => s.id === "experience")?.value).toBe("10");
  });
  it("shows 10+ scientific publications", () => {
    expect(site.home.stats.find((s) => s.id === "publications")?.value).toBe("10+");
  });
  it("shows 15+ completed projects", () => {
    expect(site.home.stats.find((s) => s.id === "projects")?.value).toBe("15+");
  });
  it("includes only experience, publications and projects, with no team count", () => {
    expect(site.home.stats.map((s) => s.id)).toEqual(["experience", "publications", "projects"]);
  });
});