import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";

function App() {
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
