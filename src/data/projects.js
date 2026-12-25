const productsImage = new URL("../assets/products.png", import.meta.url).href;
const housekonektImage = new URL("../assets/housekonekt.png", import.meta.url).href;
const projostackImage = new URL("../assets/workspaces.png", import.meta.url).href;

const projectsData = [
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
