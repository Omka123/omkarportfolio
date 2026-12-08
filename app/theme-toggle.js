"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setTheme(document.documentElement.dataset.theme);
    const onSystemChange = () => {
      let saved;
      try { saved = localStorage.getItem("portfolio-theme"); } catch {}
      if (saved === "light" || saved === "dark") return;
      document.documentElement.dataset.theme = media.matches ? "dark" : "light";
      sync();
    };
    const onStorage = () => {
      let saved;
      try { saved = localStorage.getItem("portfolio-theme"); } catch {}
      document.documentElement.dataset.theme = saved === "light" || saved === "dark"
        ? saved : media.matches ? "dark" : "light";
      sync();
    };
    sync();
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch {}
  }

  return <button type="button" className="theme-toggle" onClick={toggleTheme}
    aria-label={theme ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Toggle color theme"}>
    <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
    {theme ? (theme === "dark" ? "Light mode" : "Dark mode") : "Theme"}
  </button>;
}
