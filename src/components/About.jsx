const profilePhoto = new URL("../assets/adams-kiptalam.webp", import.meta.url).href;

const focusAreas = [
  "Authentication & authorization",
  "Role-based access control",
  "REST API design",
  "Multi-tenant applications",
  "Relational data modelling",
  "Real-time features",
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl gap-8 border-t border-border py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
      aria-labelledby="about-heading"
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8 lg:flex-col lg:items-start">
        <img
          src={profilePhoto}
          alt="Portrait of Adams Kiptalam wearing a dark suit and tie"
          width="400"
          height="400"
          loading="lazy"
          decoding="async"
          className="h-40 w-40 shrink-0 rounded-2xl border border-card-border object-cover shadow-sm sm:h-44 sm:w-44 lg:h-48 lg:w-48"
        />
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            A little about me
          </p>
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
          >
            I build software with the whole system in mind.
          </h2>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-4 text-base leading-8 text-text-muted">
          <p>
            I'm a full-stack software developer focused on building useful web
            applications, from the user interface through to the backend.
          </p>
          <p>
            I work with React, TypeScript, Node.js, and relational and document
            databases. I enjoy solving application-level engineering problems
            involving identity, access control, APIs, data modelling, and
            real-time functionality.
          </p>
          <p>
            I value clear architecture, maintainable code, and understanding
            the trade-offs behind the systems I build.
          </p>
        </div>

        <div className="rounded-2xl border border-card-border bg-surface p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-text">
            Areas I work with
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-lg border border-card-border bg-surface-muted px-3 py-2 text-sm text-text-muted"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
