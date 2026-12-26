import projectsData from "../data/projects.js";
import ProjectCard from "./cards/ProjectCard";

function Projects() {
  return (
    <section id="projects" className="space-y-4 max-w-4xl mx-auto" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-2xl font-semibold">
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {projectsData.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
