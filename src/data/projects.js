const kaziLogo = "https://raw.githubusercontent.com/kiptalam1/Kazi/main/client/public/logo.png";
const productsImage = new URL("../assets/products.png", import.meta.url).href;
const housekonektImage = new URL("../assets/housekonekt.png", import.meta.url).href;
const projostackImage = new URL("../assets/workspaces.png", import.meta.url).href;

const projectsData = [
  {
    title: "Kazi",
    description:
      "A full-stack job marketplace connecting candidates with companies and recruiters. It includes role-based access for candidates, recruiters, company administrators, and platform administrators, with email verification, secure authentication, job management, and application workflows.",
    tech: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "TanStack Query"],
    image: kaziLogo,
    liveUrl: "https://kazi-six-blue.vercel.app/",
    githubUrl: "https://github.com/kiptalam1/Kazi",
  },
  {
    title: "ProjoStack",
    description:
      "A multi-tenant workspace management platform. Members manage workspaces, projects, tasks, and team access across organizations. The application includes role-based permissions, workspace invitations, task assignments, and project tracking.",
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Tailwind CSS"],
    image: projostackImage,
    liveUrl: "https://projostack.onrender.com/",
    githubUrl: "https://github.com/kiptalam1/projostack",
  },
  {
    title: "HouseKonekt",
    description:
      "A property listing and tenant-landlord communication platform. Landlords publish property listings, while tenants browse and filter available homes and communicate directly with landlords through real-time chat.",
    tech: ["React", "TypeScript", "Express", "Socket.IO", "PostgreSQL"],
    image: housekonektImage,
    liveUrl: "https://housekonekt.onrender.com/",
    githubUrl: "https://github.com/kiptalam1/housekonekt",
  },
  {
    title: "Malibaze",
    description:
      "An e-commerce application with a product catalogue, shopping cart, user authentication, order management, and administrative order processing.",
    tech: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    image: productsImage,
    liveUrl: "https://malibazee.onrender.com/",
    githubUrl: "https://github.com/kiptalam1/malibaze",
  },
];

export default projectsData;
