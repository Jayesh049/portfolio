import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../constants";
import { menu, close } from "../assets";
import { useNavScroll } from "../hooks/useReveal";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  useNavScroll("navbar");

  return (
    <nav id="navbar">
      <div className="container">
        <div className="inner">
          <Link
            to="/"
            className="logo"
            onClick={() => {
              window.scrollTo(0, 0);
              setMobileOpen(false);
            }}
          >
            Jayesh<span>.</span>
          </Link>

          <ul className="nav-desktop">
            {navLinks.map((link) =>
              link.id === "contact" ? (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="nav-cta">
                    Hire me
                  </a>
                </li>
              ) : (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.title}</a>
                </li>
              )
            )}
          </ul>

          <button
            type="button"
            className="nav-mobile-btn"
            aria-label="Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <img src={mobileOpen ? close : menu} alt="" width={28} height={28} />
          </button>
        </div>

        {mobileOpen && (
          <ul className="nav-mobile-menu">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={link.id === "contact" ? "nav-cta inline-block" : ""}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.id === "contact" ? "Hire me" : link.title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
