export interface Project {
  id: number;
  title: string;
  image: string;
  description: string;
  techStack: string[];
  liveLink: string;
  githubRepo: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Intelli-Mind",
    image: "/new_assets/intelli-mind.png",
    description:
      "A practice interview platform with AI, coding interview questions, real-time problem-solving, and customized feedback.",
    techStack: [
      "Next.js",
      "PostgreSQL",
      "Tailwind CSS",
      "CodeMirror",
      "Piston API",
    ],
    liveLink: "https://intelli-mind.vercel.app/",
    githubRepo: "https://github.com/Shivam-Prajapati-59/Intelli-Mind",
    featured: true,
  },
  {
    id: 2,
    title: "Neurexa Landing Page",
    image: "/Neurexa.png",
    description:
      "A Web Agency landing page showcasing services and portfolio with a modern design.",
    techStack: ["Next.js", "Tailwind CSS", "framer-motion", "Typescript"],
    liveLink: "https://neurexa-landing.vercel.app/",
    githubRepo: "https://github.com/Shivam-Prajapati-59/Neurexa_Landing",
  },
  {
    id: 3,
    title: "Hive Docs",
    image: "/new_assets/hive-docs.png",
    description:
      "A real-time collaborative document editing platform with integrated chat features, allowing multiple users to work simultaneously.",
    techStack: ["Next.js", "Tailwind CSS", "Live Blocks", "Lexical Editor"],
    liveLink: "https://hive-docs-five.vercel.app/",
    githubRepo: "https://github.com/Shivam-Prajapati-59/Hive-Docs",
    featured: true,
  },
  {
    id: 4,
    title: "ED Stock",
    image: "/new_assets/Ed-stock.png",
    description:
      "An inventory management tool that leverages data analytics to provide insights on inventory trends.",
    techStack: ["React.js", "Redux", "Tailwind CSS", "Recharts", "Node.js"],
    liveLink: "https://www.youtube.com/watch?v=VuHT1SOv68o&t=5s",
    githubRepo: "https://github.com/Shivam-Prajapati-59/Mumb_hacksFinal",
  },
];

export const getFeaturedProjects = () =>
  PROJECTS.filter((project) => project.featured);

export const getProjectById = (id: number) =>
  PROJECTS.find((project) => project.id === id);
