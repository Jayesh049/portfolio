import React, { useCallback, useEffect, useState } from "react";
import { services } from "../constants";

const SERVICE_STYLES = [
  { bg: "rgba(122,158,135,.12)", emoji: "🌐" },
  { bg: "rgba(107,127,163,.12)", emoji: "📱" },
  { bg: "rgba(184,125,91,.12)", emoji: "⚡" },
  { bg: "rgba(122,158,135,.12)", emoji: "✦" },
];

const SkillsModal = ({ service, skills, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!service) return null;

  return (
    <div
      className="skills-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="skills-modal" onClick={(e) => e.stopPropagation()}>
        <h3>{service.title}</h3>
        <p style={{ fontSize: "0.8rem", color: "rgba(13,15,20,.5)", marginBottom: 12 }}>
          Skills from my resume
        </p>
        <ul>
          {skills.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <button type="button" className="skills-modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

const About = () => {
  const [modal, setModal] = useState(null);
  const closeModal = useCallback(() => setModal(null), []);

  const openService = (service) => {
    if (service.resumeSkills?.length) {
      setModal({ title: service.title, skills: service.resumeSkills });
    }
  };

  return (
    <section id="about">
      <div className="container">
        <div className="section-label reveal">Introduction</div>
        <h2 className="section-title reveal reveal-d1">
          Building with <em>purpose</em>
          <br />
          and precision.
        </h2>
        <div className="about-grid">
          <div className="about-text reveal reveal-d2">
            <p>
              I&apos;m a <strong>Full Stack Engineer</strong> with experience designing
              and deploying scalable systems across enterprise inspections, database
              administration, property rentals, and food delivery platforms.
            </p>
            <p>
              I specialize in <strong>React, Node.js, Angular, Java/Spring Boot, .NET,
              PostgreSQL, MySQL, and Oracle</strong> — with secure auth, workflow automation,
              and database optimization for high availability.
            </p>
            <p>
              B.Tech in Information Technology (8.6 CGPA). Open to roles where I can ship
              reliable software and learn fast alongside strong teams.
            </p>
          </div>
          <div className="services-grid reveal reveal-d3">
            {services.map((service, i) => (
              <button
                key={service.title}
                type="button"
                className="service-card"
                onClick={() => openService(service)}
              >
                <div
                  className="service-icon"
                  style={{ background: SERVICE_STYLES[i]?.bg }}
                >
                  {SERVICE_STYLES[i]?.emoji}
                </div>
                <h3>{service.title}</h3>
                <p>
                  {service.resumeSkills?.[0]?.slice(0, 72)}
                  {service.resumeSkills?.[0]?.length > 72 ? "…" : ""} — tap for full list
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
      {modal && (
        <SkillsModal
          service={modal}
          skills={modal.skills}
          onClose={closeModal}
        />
      )}
    </section>
  );
};

export default About;
