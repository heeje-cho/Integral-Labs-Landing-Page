import React from "react";
import { ctaSection } from "../data/mockData";

interface CtaSectionProps {
  readonly className?: string;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ className = "" }) => {
  return (
    <section className={`py-24 px-8 md:px-12 ${className}`}>
      <div className="max-w-4xl mx-auto bg-primary rounded-lg p-16 text-center text-on-primary relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8">
            {ctaSection.headline}
          </h2>
          <p className="text-on-primary/70 mb-12 max-w-xl mx-auto text-lg">
            {ctaSection.description}
          </p>
          <button className="bg-on-primary text-primary px-12 py-4 rounded-lg font-headline font-extrabold text-lg transition-transform active:scale-95">
            {ctaSection.buttonText}
          </button>
        </div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
};

export default CtaSection;
