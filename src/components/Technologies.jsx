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
    name: "Backend & databases",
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
    <section className="mx-auto max-w-4xl space-y-5 py-8" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="text-2xl font-semibold text-text">
        Technical Skills
      </h2>

      {skillGroups.map((group) => (
        <div key={group.name} className="space-y-3">
          <h3 className="text-lg font-semibold text-text">{group.name}</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {group.skills.map(({ name, icon: Icon, color }) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-md border border-border bg-surface p-3 transition hover:shadow-sm"
              >
                <Icon size={18} color={color} aria-hidden="true" />
                <span className="text-sm text-text">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
