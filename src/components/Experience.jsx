import React, { useCallback, useEffect, useState } from "react";
import { experiences } from "../constants";

const ExperienceDetailModal = ({ experience, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!experience) return null;

  return (
    <div
      className="experience-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-modal-title"
      onClick={onClose}
    >
      <div className="experience-modal" onClick={(e) => e.stopPropagation()}>
        <div className="experience-modal-header">
          <div className="company-logo">
            <img src={experience.icon} alt="" />
          </div>
          <div>
            <p className="experience-modal-date">{experience.date}</p>
            <h3 id="experience-modal-title">{experience.title}</h3>
            <p className="experience-modal-company">{experience.company_name}</p>
          </div>
        </div>

        <p className="experience-modal-label">What I did</p>
        <ul className="experience-modal-list">
          {experience.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <button type="button" className="skills-modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

const Experience = () => {
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="experience">
      <div className="container">
        <div className="section-label reveal">Career</div>
        <h2 className="section-title reveal reveal-d1">
          Where I&apos;ve
          <br />
          <em>made an impact</em>.
        </h2>
        <p className="experience-hint reveal reveal-d2">
          Click any role to read the full scope of work from my portfolio &amp; resume.
        </p>
        <div className="timeline">
          {experiences.map((exp) => (
            <button
              key={`${exp.company_name}-${exp.title}`}
              type="button"
              className="timeline-item timeline-item--clickable reveal"
              onClick={() => setSelected(exp)}
              aria-label={`${exp.title} at ${exp.company_name} — view full details`}
            >
              <div className="timeline-meta">
                <div className="timeline-year">{exp.date}</div>
                <div className="timeline-company">
                  <div className="company-logo">
                    <img src={exp.icon} alt="" />
                  </div>
                  <span className="company-name">{exp.company_name}</span>
                </div>
              </div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <p className="timeline-preview">
                  {exp.points[0]?.length > 120
                    ? `${exp.points[0].slice(0, 120)}…`
                    : exp.points[0]}
                </p>
                <span className="timeline-cta">View full details →</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <ExperienceDetailModal experience={selected} onClose={closeModal} />
      )}
    </section>
  );
};

export default Experience;
