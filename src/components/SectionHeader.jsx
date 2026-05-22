import React from "react";

/**
 * Recruiter-friendly section title pattern (matches portfolio.html structure).
 */
const SectionHeader = ({ label, children }) => (
  <div className="mb-10 md:mb-14">
    <p className="mb-4 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">
      <span className="h-px w-8 shrink-0 bg-accent" aria-hidden />
      {label}
    </p>
    <div className="font-display text-[clamp(30px,3.5vw,48px)] font-extrabold leading-[1.12] tracking-tight text-white [&_em]:font-serif [&_em]:font-light [&_em]:not-italic [&_em]:text-accent">
      {children}
    </div>
  </div>
);

export default SectionHeader;
