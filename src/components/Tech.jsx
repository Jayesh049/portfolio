import React from "react";
import { technologies } from "../constants";

const TechPill = ({ name, icon }) => (
  <div className="tech-pill">
    <img src={icon} alt="" width={28} height={28} loading="lazy" decoding="async" />
    <span>{name}</span>
  </div>
);

const TechTrack = ({ items, className = "" }) => (
  <div className={`tech-track ${className}`}>
    {[0, 1].map((dup) =>
      items.map((t) => <TechPill key={`${dup}-${t.name}`} name={t.name} icon={t.icon} />)
    )}
  </div>
);

const Tech = () => {
  const mid = Math.ceil(technologies.length / 2);
  const row1 = technologies.slice(0, mid);
  const row2 = technologies.slice(mid);

  return (
    <section id="tech">
      <div className="container">
        <div className="section-label reveal">Technologies</div>
        <h2 className="section-title reveal reveal-d1">
          Tools I work
          <br />
          with <em>daily</em>.
        </h2>
      </div>
      <div className="tech-track-wrap">
        <TechTrack items={row1} />
        <TechTrack items={row2} className="tech-track-2" />
      </div>
    </section>
  );
};

export default Tech;
