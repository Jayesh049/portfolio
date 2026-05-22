import React from "react";

const Hero = () => (
  <section id="hero">
    <div className="hero-bg" aria-hidden />
    <div className="hero-grain" aria-hidden />
    <div className="container">
      <div className="hero-content">
        <div className="hero-eyebrow">Available for opportunities</div>
        <h1>
          Crafting <em>digital</em>
          <br />
          experiences
        </h1>
        <p className="hero-sub">
          Full-stack engineer with experience across React, Node.js, Java/Spring,
          and enterprise systems. I build thoughtful, performant applications where
          design and engineering meet — turning ideas into reliable products.
        </p>
        <div className="hero-actions">
          <a href="#work" className="btn-primary">
            View my work
          </a>
          <a href="#contact" className="btn-ghost">
            Let&apos;s talk
          </a>
        </div>
      </div>
    </div>
    <a href="#about" className="hero-scroll" aria-label="Scroll to about">
      <span className="scroll-text">Scroll</span>
      <div className="scroll-line" />
    </a>
  </section>
);

export default Hero;
