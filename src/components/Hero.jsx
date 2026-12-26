import { FaNodeJs, FaReact } from "react-icons/fa";

const coreStack = [
  "TypeScript",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl gap-10 py-16 sm:py-20 md:grid-cols-[1.35fr_0.8fr] md:items-center md:gap-14 lg:py-24"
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
                  className="rounded-lg border border-card-border bg-surface-muted px-2.5 py-1.5 text-xs font-medium text-text-muted"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
