import { ReactNode } from "react";

export interface SkillCategory {
  name: string;
  icon: ReactNode;
  skills: string[];
  bgColor: string;
}

// Icon components will be passed from the component
export const getSkillsData = (icons: {
  frontend: ReactNode;
  backend: ReactNode;
  language: ReactNode;
  devops: ReactNode;
}): SkillCategory[] => [
  {
    name: "Frontend",
    icon: icons.frontend,
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    bgColor: "bg-blue-500/10",
  },
  {
    name: "Backend",
    icon: icons.backend,
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    bgColor: "bg-red-500/10",
  },
  {
    name: "Language",
    icon: icons.language,
    skills: ["C++", "Solidity", "TypeScript", "Rust"],
    bgColor: "bg-yellow-500/10",
  },
  {
    name: "DevOps",
    icon: icons.devops,
    skills: ["Docker", "Vercel", "CI/CD"],
    bgColor: "bg-yellow-500/10",
  },
];
