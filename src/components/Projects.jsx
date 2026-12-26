import projectsData from "../data/projects.js";
import ProjectCard from "./cards/ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-border py-16 sm:py-20"
      aria-labelledby="projects-heading"
    >
      <div className="mb-8 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Selected work
        </p>
        <h2
          id="projects-heading"
          className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
        >
          Projects
        </h2>
        <p className="text-base leading-7 text-text-muted">
          A selection of applications I've built, exploring product workflows,
          frontend experiences, backend systems, and data-driven features.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projectsData.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
