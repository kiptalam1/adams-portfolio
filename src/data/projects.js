const kaziImage = new URL("../assets/kazi-preview.webp", import.meta.url).href;
const productsImage = new URL("../assets/products.webp", import.meta.url).href;
const housekonektImage = new URL("../assets/housekonekt.webp", import.meta.url).href;
const projostackImage = new URL("../assets/workspaces.webp", import.meta.url).href;

const responsiveImageSrcSet = (name) =>
  [480, 960, 1440]
    .map(
      (width) =>
        `${new URL(`../assets/responsive/${name}-${width}.webp`, import.meta.url).href} ${width}w`,
    )
    .join(", ");

const projectsData = [
  {
    title: "Kazi",
    description:
      "A full-stack job marketplace connecting candidates with companies and recruiters. It includes role-based access for candidates, recruiters, company administrators, and platform administrators, with email verification, secure authentication, job management, and application workflows.",
    tech: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "TanStack Query"],
    image: kaziImage,
    imageSrcSet: responsiveImageSrcSet("kazi-preview"),
    liveUrl: "https://kazi-six-blue.vercel.app/",
    githubUrl: "https://github.com/kiptalam1/Kazi",
  },
  {
    title: "ProjoStack",
    description:
      "A multi-tenant workspace management platform. Members manage workspaces, projects, tasks, and team access across organizations. The application includes role-based permissions, workspace invitations, task assignments, and project tracking.",
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Tailwind CSS"],
    image: projostackImage,
    imageSrcSet: responsiveImageSrcSet("workspaces"),
    liveUrl: "https://projostack.onrender.com/",
    githubUrl: "https://github.com/kiptalam1/projostack",
  },
  {
    title: "HouseKonekt",
    description:
      "A property listing and tenant-landlord communication platform. Landlords publish property listings, while tenants browse and filter available homes and communicate directly with landlords through real-time chat.",
    tech: ["React", "TypeScript", "Express", "Socket.IO", "PostgreSQL"],
    image: housekonektImage,
    imageSrcSet: responsiveImageSrcSet("housekonekt"),
    liveUrl: "https://housekonekt.onrender.com/",
    githubUrl: "https://github.com/kiptalam1/housekonekt",
  },
  {
    title: "Malibaze",
    description:
      "An e-commerce application with a product catalogue, shopping cart, user authentication, order management, and administrative order processing.",
    tech: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    image: productsImage,
    imageSrcSet: responsiveImageSrcSet("products"),
    liveUrl: "https://malibazee.onrender.com/",
    githubUrl: "https://github.com/kiptalam1/malibaze",
  },
];

export default projectsData;
