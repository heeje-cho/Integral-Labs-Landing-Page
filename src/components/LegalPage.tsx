import { useEffect } from "react";

import type { LegalDocument } from "../data/legalDocuments";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface LegalPageProps {
  readonly legalDocument: LegalDocument;
}

function LegalParagraph({ text }: { readonly text: string }) {
  if (text === "Email: heeje@integrallab.io") {
    return (
      <p>
        Email:{" "}
        <a
          className="font-semibold text-on-surface underline decoration-outline-variant underline-offset-4 hover:text-primary"
          href="mailto:heeje@integrallab.io"
        >
          heeje@integrallab.io
        </a>
      </p>
    );
  }

  if (text === "Website: https://integrallab.io") {
    return (
      <p>
        Website:{" "}
        <a
          className="font-semibold text-on-surface underline decoration-outline-variant underline-offset-4 hover:text-primary"
          href="https://integrallab.io"
        >
          https://integrallab.io
        </a>
      </p>
    );
  }

  return <p>{text}</p>;
}

export function LegalPage({ legalDocument }: LegalPageProps) {
  useEffect(() => {
    document.title = `Integral Labs | ${legalDocument.title}`;
  }, [legalDocument.title]);

  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary selection:text-on-primary">
      <Navbar />
      <main className="px-6 pb-8 pt-36 md:px-12 md:pt-44">
        <article className="mx-auto max-w-3xl">
          <header className="border-b border-outline-variant pb-10 md:pb-14">
            <h1 className="font-headline text-5xl font-extrabold tracking-tighter md:text-7xl">
              {legalDocument.title}
            </h1>
            <p className="mt-5 font-label text-xs font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
              Effective date: {legalDocument.effectiveDate}
            </p>
          </header>

          <div className="space-y-5 py-10 text-lg leading-8 text-on-surface-variant md:py-14">
            {legalDocument.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-12">
            {legalDocument.sections.map((section) => (
              <section
                className={section.level === 3 ? "md:pl-6" : undefined}
                key={section.heading}
              >
                {section.level === 3 ? (
                  <h3 className="mb-5 font-headline text-xl font-bold tracking-tight md:text-2xl">
                    {section.heading}
                  </h3>
                ) : (
                  <h2 className="mb-5 font-headline text-2xl font-bold tracking-tight md:text-3xl">
                    {section.heading}
                  </h2>
                )}
                <div className="space-y-5 leading-7 text-on-surface-variant">
                  {section.paragraphs.map((paragraph) => (
                    <LegalParagraph key={paragraph} text={paragraph} />
                  ))}
                  {section.items ? (
                    <ul className="list-disc space-y-3 pl-6 marker:text-outline">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export default LegalPage;
