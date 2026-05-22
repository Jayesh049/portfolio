import React from "react";
import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Tech from "./components/Tech";
import Works from "./components/Works";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ThemeSwitcher from "./components/ThemeSwitcher";
import { useReveal } from "./hooks/useReveal";

const App = () => {
  useReveal();

  return (
    <BrowserRouter>
      <div className="portfolio-editorial">
        <CustomCursor />
        <ThemeSwitcher />
        <Navbar />
        <Hero />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Tech />
        <div className="divider" />
        <Works />
        <div className="divider" />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
