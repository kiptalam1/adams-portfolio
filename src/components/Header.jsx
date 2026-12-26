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
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Theme changes still apply for the current session.
    }
  }, [theme]);

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    function updateActiveSection() {
      const isAtPageTop = window.scrollY <= 2;
      const isAtPageBottom =
        window.scrollY > 2 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;

      let nextActiveSection = null;

      if (isAtPageTop) {
        nextActiveSection = sections[0]?.id ?? null;
      } else if (isAtPageBottom) {
        nextActiveSection = sections.at(-1)?.id ?? null;
      } else {
        const scrollPaddingTop =
          Number.parseFloat(
            window.getComputedStyle(document.documentElement).scrollPaddingTop,
          ) || 0;
        const activationLine = Math.max(
          window.innerHeight * 0.25,
          scrollPaddingTop,
        );
        nextActiveSection = sections[0]?.id ?? null;

        for (const section of sections) {
          if (section.getBoundingClientRect().top > activationLine) break;
          nextActiveSection = section.id;
        }
      }

      setActiveSection((current) =>
        current === nextActiveSection ? current : nextActiveSection,
      );
    }

    let animationFrameId = null;

    function scheduleActiveSectionUpdate() {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrameId = null;
      });
    }

    updateActiveSection();
    window.addEventListener("scroll", scheduleActiveSectionUpdate, {
      passive: true,
    });
    window.addEventListener("resize", scheduleActiveSectionUpdate);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleActiveSectionUpdate)
        : null;

    if (resizeObserver) {
      sections.forEach((section) => resizeObserver.observe(section));
      resizeObserver.observe(document.documentElement);
    }

    document.fonts?.addEventListener(
      "loadingdone",
      scheduleActiveSectionUpdate,
    );

    return () => {
      window.removeEventListener("scroll", scheduleActiveSectionUpdate);
      window.removeEventListener("resize", scheduleActiveSectionUpdate);
      resizeObserver?.disconnect();
      document.fonts?.removeEventListener(
        "loadingdone",
        scheduleActiveSectionUpdate,
      );

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <header
      className="-mx-5 sticky top-0 z-40 border-b border-border bg-bg/90 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 sm:py-4 lg:-mx-10 lg:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between">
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

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-card-border bg-surface text-text-muted transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:hidden"
          >
            {theme === "dark" ? (
              <PiSunHorizon color="#FBBF24" size={19} aria-hidden="true" />
            ) : (
              <GiMoonOrbit color="#818CF8" size={18} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-5">
          <nav aria-label="Main navigation" className="min-w-0 flex-1 sm:flex-none">
            <ul className="flex items-center justify-between gap-2 text-xs font-medium text-text-muted sm:justify-start sm:gap-5 sm:text-sm">
              {navigation.map(({ label, href }) => {
                const isActive = activeSection === href.slice(1);

                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-current={isActive ? "location" : undefined}
                      className={`block whitespace-nowrap border-b-2 py-1.5 transition-colors focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                        isActive
                          ? "border-primary font-semibold text-primary"
                          : "border-transparent hover:text-primary"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <span className="hidden h-5 w-px bg-border sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            className="hidden size-9 shrink-0 place-items-center rounded-xl border border-card-border bg-surface text-text-muted transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:grid"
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
