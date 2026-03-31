import React from "react";
import { hero } from "../data/mockData";

interface HeroSectionProps {
  readonly className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  className = "",
}) => {
  return (
    <section
      className={`px-8 md:px-12 max-w-[1440px] mx-auto mb-24 md:mb-48 ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-12">
            {hero.headline}
          </h1>
          <p className="font-body text-xl md:text-2xl text-on-surface-variant leading-relaxed max-w-2xl">
            {hero.description}
          </p>
        </div>
        <div className="lg:col-span-4 lg:pt-24 flex justify-end">
          <div className="w-full aspect-square rounded-lg bg-surface-container overflow-hidden group">
            <img
              className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
              alt={hero.imageAlt}
              src={hero.imageUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
