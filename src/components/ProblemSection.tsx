import React from "react";
import { problemSection } from "../data/mockData";

interface ProblemSectionProps {
  readonly className?: string;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({
  className = "",
}) => {
  const { sectionTitle, mainCard, statCard, labImageUrl, labImageAlt, infoCards } =
    problemSection;

  return (
    <section
      className={`bg-surface-container py-24 px-8 md:px-12 ${className}`}
      id="problem"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight mt-4">
            {sectionTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Hardware Siloes Card */}
          <div className="md:col-span-2 bg-surface-container-lowest p-12 rounded-lg flex flex-col justify-between min-h-[400px]">
            <div className="max-w-2xl">
              <h3 className="font-headline text-3xl font-bold mb-8">
                {mainCard.title}
              </h3>
              <div className="space-y-6">
                {mainCard.paragraphs.map((text, i) => (
                  <p
                    key={i}
                    className="text-on-surface-variant text-lg leading-relaxed"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 text-primary mt-8">
              <span className="material-symbols-outlined text-4xl">
                {mainCard.footerIcon}
              </span>
              <span className="font-headline font-bold">
                {mainCard.footerLabel}
              </span>
            </div>
          </div>

          {/* Stat Card */}
          <div className="bg-inverse-surface text-on-primary p-12 rounded-lg flex flex-col justify-center">
            <div className="text-5xl font-headline font-black mb-4">
              {statCard.value}
            </div>
            <p className="text-on-primary/70 font-label tracking-wide uppercase text-xs">
              {statCard.label}
            </p>
          </div>

          {/* Lab Image */}
          <div className="bg-surface-container-high p-8 rounded-lg flex items-center justify-center">
            <img
              className="rounded-lg mix-blend-multiply opacity-80 grayscale"
              alt={labImageAlt}
              src={labImageUrl}
            />
          </div>

          {/* Info Cards */}
          <div className="md:col-span-2 bg-surface-container-lowest p-12 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {infoCards.map((card) => (
                <div key={card.title}>
                  <span className="material-symbols-outlined mb-6 block text-outline">
                    {card.icon}
                  </span>
                  <h4 className="font-headline font-bold mb-3">{card.title}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
