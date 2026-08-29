import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("legal routes", () => {
  it("renders the Terms of Service at /terms", () => {
    const markup = renderToStaticMarkup(<App pathname="/terms" />);

    expect(markup).toContain("<h1");
    expect(markup).toContain("Terms of Service");
    expect(markup).toContain("Laboratory and instrument safety");
    expect(markup).toContain('href="mailto:heeje@integrallab.io"');
    expect(markup).not.toContain("The AI brain for every laboratory.");
  });

  it("keeps the legal title before the effective date", () => {
    const markup = renderToStaticMarkup(<App pathname="/terms" />);

    expect(markup.indexOf("Terms of Service")).toBeLessThan(
      markup.indexOf("Effective date: August 29, 2026"),
    );
  });

  it("renders the Privacy Policy at /privacy", () => {
    const markup = renderToStaticMarkup(<App pathname="/privacy" />);

    expect(markup).toContain("Privacy Policy");
    expect(markup).toContain("Google Sign-In information");
    expect(markup).toContain("<ul");
    expect(markup).not.toContain("The AI brain for every laboratory.");
  });

  it("preserves nested headings in the Privacy Policy", () => {
    const markup = renderToStaticMarkup(<App pathname="/privacy" />);

    expect(markup).toMatch(/<h2[^>]*>Information we collect<\/h2>/);
    expect(markup).toMatch(/<h3[^>]*>Google Sign-In information<\/h3>/);
  });

  it.each([
    ["/terms/", "Terms of Service"],
    ["/privacy/", "Privacy Policy"],
  ])("accepts a trailing slash for %s", (pathname, title) => {
    const markup = renderToStaticMarkup(<App pathname={pathname} />);

    expect(markup).toContain(title);
    expect(markup).not.toContain("The AI brain for every laboratory.");
  });
});

describe("site navigation", () => {
  it("links to both legal pages from the footer", () => {
    const markup = renderToStaticMarkup(<App pathname="/" />);

    expect(markup).toContain('href="/terms"');
    expect(markup).toContain('href="/privacy"');
  });

  it("keeps the primary navigation usable from a legal page", () => {
    const markup = renderToStaticMarkup(<App pathname="/terms" />);

    expect(markup).toMatch(/<a[^>]*href="\/"[^>]*>Integral Labs<\/a>/);
    expect(markup).toContain('href="/#problem"');
    expect(markup).toContain('href="/#solution"');
  });
});
