import React from "react";
import { technologies } from "../constants";

const MarqueeTech = () => (
  <div className="border-y border-white/10 bg-black-100/35 py-4">
    <div className="relative overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-10 pr-10">
            {technologies.map((t) => (
              <span
                key={`${dup}-${t.name}`}
                className="flex items-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-secondary"
              >
                {t.name}
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default MarqueeTech;
