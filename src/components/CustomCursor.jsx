import { useEffect } from "react";

/** portfolio.html cursor — dot + lagging ring via left/top */
const CustomCursor = () => {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return undefined;

    const root = document.querySelector(".portfolio-editorial");
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    if (!cursor || !ring || !root) return undefined;

    root.classList.add("custom-cursor-active");

    let ringTimer = 0;

    const onMove = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;

      clearTimeout(ringTimer);
      ringTimer = window.setTimeout(() => {
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
      }, 60);

      const interactive = !!e.target.closest(
        "a, button, input, textarea, select, .service-card, .project-card, .form-submit, .timeline-item--clickable"
      );
      root.classList.toggle("cursor-hover", interactive);
    };

    document.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      clearTimeout(ringTimer);
      root.classList.remove("custom-cursor-active", "cursor-hover");
    };
  }, []);

  return (
    <>
      <div id="cursor" aria-hidden />
      <div id="cursor-ring" aria-hidden />
    </>
  );
};

export default CustomCursor;
