import { useEffect, useState } from "react";
import { GiMoonOrbit } from "react-icons/gi";
import { PiSunHorizon } from "react-icons/pi";

function getInitialTheme() {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

const navigation = [
  { label: "About", href: "#about-heading" },
  { label: "Skills", href: "#skills-heading" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Theme changes still apply for the current session.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <header
      className="-mx-5 sticky top-0 z-40 border-b border-border/70 bg-bg/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="Adams Kiptalam, back to top"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-sm font-bold tracking-tight text-primary-foreground shadow-sm">
            AK
          </span>
          <span className="text-sm font-semibold tracking-tight text-text sm:text-base">
            Adams Kiptalam
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Main navigation">
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-text-muted sm:gap-x-5 sm:text-sm">
              {navigation.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="rounded-md transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="h-5 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-text-muted transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {theme === "dark" ? (
              <PiSunHorizon color="#FBBF24" size={19} aria-hidden="true" />
            ) : (
              <GiMoonOrbit color="#818CF8" size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
