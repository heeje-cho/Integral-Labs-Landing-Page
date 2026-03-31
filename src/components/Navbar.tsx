import React from "react";
import { siteTitle, navLinks } from "../data/mockData";
import { useScrollToSection } from "../hooks/useScrollToSection";

interface NavbarProps {
  readonly className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ className = "" }) => {
  const handleClick = useScrollToSection();

  return (
    <nav
      className={`fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl ${className}`}
    >
      <div className="flex justify-between items-center px-8 md:px-12 py-5 max-w-[1440px] mx-auto">
        <div className="font-headline text-2xl font-black tracking-tighter text-neutral-950">
          {siteTitle}
        </div>
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleClick}
              className="font-headline tracking-tight font-semibold text-sm text-neutral-500 hover:text-neutral-950 transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center space-x-6">
          <span className="material-symbols-outlined text-neutral-950">
            science
          </span>
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-headline font-semibold text-sm active:scale-[0.98] transition-transform duration-150">
            Get in touch
          </button>
        </div>
      </div>
      <div className="bg-neutral-200/50 h-px w-full absolute bottom-0" />
    </nav>
  );
};

export default Navbar;
