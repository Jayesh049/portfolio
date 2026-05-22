import React from "react";
import { projects } from "../constants";

const IconGithub = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const IconExternal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const Works = () => (
  <section id="work">
    <div className="container">
      <div className="section-label reveal">Selected Work</div>
      <h2 className="section-title reveal reveal-d1">
        Projects that
        <br />
        tell a <em>story</em>.
      </h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className={`project-card reveal ${index === 0 ? "reveal-d2" : index === 1 ? "reveal-d2" : "reveal-d3"}`}
          >
            <div className="project-img">
              <img src={project.image} alt={project.name} loading="lazy" decoding="async" />
            </div>
            <div className="project-body">
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag.name} className="tag">
                    {tag.name}
                  </span>
                ))}
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                <a
                  href={project.source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <IconGithub />
                  GitHub
                </a>
                <a
                  href={project.live_deployed_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <IconExternal />
                  Live Demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Works;
