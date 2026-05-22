import { useEffect } from "react";

/** portfolio.html scroll reveal */
export function useReveal(rootSelector = ".portfolio-editorial") {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root) return undefined;

    const reveals = root.querySelectorAll(".reveal");
    if (!reveals.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootSelector]);
}

export function useNavScroll(navId = "navbar") {
  useEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav) return undefined;

    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navId]);
}
