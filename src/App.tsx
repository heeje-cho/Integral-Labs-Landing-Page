import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";
import { LegalPage } from "./components/LegalPage";
import { privacyDocument, termsDocument } from "./data/legalDocuments";
import { useScrollToHash } from "./hooks/useScrollToHash";

interface AppProps {
  readonly pathname?: string;
}

function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

function App({ pathname }: AppProps) {
  const currentPathname =
    pathname ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const normalizedPathname = normalizePathname(currentPathname);
  useScrollToHash(normalizedPathname);

  if (normalizedPathname === "/terms") {
    return <LegalPage legalDocument={termsDocument} />;
  }

  if (normalizedPathname === "/privacy") {
    return <LegalPage legalDocument={privacyDocument} />;
  }

  return (
    <div className="bg-background text-on-surface selection:bg-primary selection:text-on-primary">
      <Navbar />
      <main className="pt-32">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
