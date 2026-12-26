import { useEffect, useState } from "react";
import { FaNodeJs, FaReact } from "react-icons/fa";
import { GiMoonOrbit } from "react-icons/gi";
import { PiSunHorizon } from "react-icons/pi";

const navigation = [
  { label: "About", href: "#about-heading" },
  { label: "Skills", href: "#skills-heading" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const coreStack = [
  "TypeScript",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
];

export default function Header() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <header id="top" className="mx-auto max-w-6xl">
      <div className="sticky top-0 z-40 -mx-5 border-b border-border/70 bg-bg/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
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
      </div>

      <section
        className="grid gap-10 py-16 sm:py-20 md:grid-cols-[1.35fr_0.8fr] md:items-center md:gap-14 lg:py-24"
        aria-labelledby="hero-title"
      >
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-muted">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Full-Stack Software Developer
            <span className="text-border" aria-hidden="true">/</span>
            Kenya
          </div>

          <div className="space-y-4">
            <h1
              id="hero-title"
              className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-text sm:text-5xl lg:text-6xl"
            >
              Building web applications from{" "}
              <span className="text-primary">interface to backend.</span>
            </h1>
            <p className="max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
              I build production-ready applications with modern frontend and
              backend technologies, focusing on maintainable architecture,
              secure access control, and reliable data-driven features.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore projects
              <span className="ml-2" aria-hidden="true">↗</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-text transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get in touch
            </a>
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-7">
          <div
            className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Engineering focus
              </p>
              <h2 className="text-xl font-semibold tracking-tight text-text">
                Building beyond the UI
              </h2>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-surface-muted text-primary">
                  <FaReact size={16} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-text">Frontend engineering</span>
                  <span className="mt-1 block text-sm leading-6 text-text-muted">
                    Responsive interfaces and thoughtful user experiences.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-surface-muted text-primary">
                  <FaNodeJs size={16} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-text">Backend engineering</span>
                  <span className="mt-1 block text-sm leading-6 text-text-muted">
                    APIs, authentication, authorization, and data modelling.
                  </span>
                </span>
              </li>
            </ul>

            <div className="border-t border-border pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                Core technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-medium text-text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </section>
    </header>
  );
}
