import React from "react";
import { solutionSection } from "../data/mockData";
import { SequenceReader } from "./SequenceReader";

interface SolutionSectionProps {
  readonly className?: string;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({
  className = "",
}) => {
  const { sectionTitle, description, features } = solutionSection;

  return (
    <section
      className={`py-24 px-8 md:px-12 max-w-[1440px] mx-auto ${className}`}
      id="solution"
    >
      <div className="mb-16 text-right">
        <h2 className="font-headline text-4xl font-bold tracking-tight mt-4">
          {sectionTitle}
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <SequenceReader />
        </div>
        <div className="order-1 lg:order-2 space-y-12">
          <p className="text-on-surface-variant text-xl leading-relaxed">
            {description}
          </p>
          <div className="space-y-16">
            {features.map((feature) => (
              <div key={feature.title} className="max-w-md">
                <h4 className="font-headline font-extrabold text-lg mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
