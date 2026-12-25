import { useEffect, useState } from "react";
import { FaNodeJs, FaReact } from "react-icons/fa";
import { GiMoonOrbit } from "react-icons/gi";
import { PiSunHorizon } from "react-icons/pi";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <header className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Adams Kiptalam</h1>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="rounded-lg p-2 transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {theme === "dark" ? (
            <PiSunHorizon color="#FBBF24" size={20} aria-hidden="true" />
          ) : (
            <GiMoonOrbit color="#818CF8" size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="text-lg text-muted">
        Full-Stack Software Developer <span className="mx-2 text-gray-500" aria-hidden="true">•</span>
        Based in Kenya
      </p>

      <p className="max-w-3xl leading-relaxed">
        I build production-oriented web applications, working across{" "}
        <span className="inline-flex items-center gap-1 rounded-lg bg-surface-muted px-2 py-1">
          <FaReact size={14} color="#61DAFB" aria-hidden="true" /> React
        </span>{" "}
        interfaces and{" "}
        <span className="inline-flex items-center gap-1 rounded-lg bg-surface-muted px-2 py-1">
          <FaNodeJs size={14} color="#68A063" aria-hidden="true" /> Node.js
        </span>{" "}
        backends. My work focuses on maintainable application architecture,
        secure access control, and reliable data-driven features.
      </p>
    </header>
  );
}
