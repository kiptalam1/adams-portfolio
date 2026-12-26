import {
  SiExpress,
  SiGit,
  SiJavascript,
  SiJest,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import { VscGithub } from "react-icons/vsc";

const skillGroups = [
  {
    name: "Frontend",
    description: "Building accessible, responsive interfaces and managing client-side state.",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#8A8A8A" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "TanStack Query", icon: SiTanstack, color: "#FF4154" },
    ],
  },
  {
    name: "Backend & data",
    description: "Developing APIs, application logic, and database-backed features.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "Express", icon: SiExpress, color: "#8A8A8A" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Prisma", icon: SiPrisma, color: "#5A67D8" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Socket.IO", icon: SiSocketdotio, color: "#8A8A8A" },
    ],
  },
  {
    name: "Tools & testing",
    description: "Version control and automated testing workflows.",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: VscGithub, color: "#8A8A8A" },
      { name: "Jest", icon: SiJest, color: "#C21325" },
      { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
    ],
  },
];

export default function Technologies() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-border py-16 sm:py-20"
      aria-labelledby="skills-heading"
    >
      <div className="mb-8 max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Tools of the trade
        </p>
        <h2
          id="skills-heading"
          className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
        >
          Technical skills
        </h2>
        <p className="text-base leading-7 text-text-muted">
          The technologies I use to design, build, test, and maintain web
          applications.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.name}
            className="rounded-2xl border border-card-border bg-surface p-5 shadow-sm transition-colors hover:border-primary/40 sm:p-6"
          >
            <div className="mb-5 space-y-2">
              <h3 className="text-lg font-semibold text-text">{group.name}</h3>
              <p className="min-h-12 text-sm leading-6 text-text-muted">
                {group.description}
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-2" aria-label={`${group.name} technologies`}>
              {group.skills.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  className="flex min-w-0 items-center gap-2 rounded-lg bg-surface-muted px-3 py-2.5"
                >
                  <Icon
                    className="shrink-0"
                    size={17}
                    color={color}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words text-xs font-medium text-text sm:text-sm">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
