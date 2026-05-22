import { useEffect, useState } from "react";

const THEMES = [
  { id: "obsidian", title: "Black Obsidian" },
  { id: "rose", title: "Dusty Rose" },
  { id: "teal", title: "Ocean Teal" },
];

const STORAGE_KEY = "portfolio-theme";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState("obsidian");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const initial =
      saved && THEMES.some((t) => t.id === saved) ? saved : "obsidian";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const pick = (id) => {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    localStorage.setItem(STORAGE_KEY, id);
  };

  return (
    <div id="theme-sw" role="group" aria-label="Color theme">
      <span>Theme</span>
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tbtn${theme === t.id ? " on" : ""}`}
          data-t={t.id}
          title={t.title}
          aria-label={t.title}
          aria-pressed={theme === t.id}
          onClick={() => pick(t.id)}
        />
      ))}
    </div>
  );
};

export default ThemeSwitcher;
