import React from "react";
import { footer } from "../data/mockData";

interface FooterProps {
  readonly className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = "" }) => {
  return (
    <footer className={`w-full py-12 px-8 mt-24 bg-surface-container ${className}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-t border-neutral-300/30 pt-12">
        <div className="space-y-4">
          <div className="font-headline font-bold text-lg text-neutral-900">
            {footer.companyName}
          </div>
          <p className="font-body text-xs uppercase tracking-widest font-medium text-neutral-500">
            {footer.copyright}
          </p>
        </div>
        <nav
          aria-label="Legal"
          className="flex gap-6 md:justify-self-end"
        >
          <a
            className="font-body text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            href="/terms"
          >
            Terms of Service
          </a>
          <a
            className="font-body text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            href="/privacy"
          >
            Privacy Policy
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
