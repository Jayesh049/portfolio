import React from "react";
import { socialLinks } from "../constants";

const Footer = () => {
  const year = new Date().getFullYear();
  const socials = socialLinks.filter((l) => l.label !== "Resume (PDF)" && l.label !== "Email");

  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <a href="#" className="footer-logo" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
            Jayesh<span>.</span>
          </a>
          <p className="footer-copy">© {year} · Built with care</p>
          <div className="footer-socials">
            {socials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
