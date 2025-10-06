export interface Experience {
  id: number;
  title: string;
  duration: string;
  company?: string;
  location?: string;
  description: string;
  current?: boolean;
}

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    title: "Superdev Fellowship",
    duration: "July 2025 - Present",
    description:
      "Currently building projects in Rust, Anchor, and Solana to gain more knowledge about decentralized application development.",
    current: true,
  },
  {
    id: 2,
    title: "Full Stack Intern",
    duration: "April 2025 - July 2025",
    company: "Uknowva HRMS",
    location: "Mumbai, India",
    description:
      "During my internship, I worked on web applications using Next.js and Node.js. Tested and calibrated the OCR models for accuracy and speed, improving recognition reliability of documents in real-world environments.",
  },
];

export const getCurrentExperience = () =>
  EXPERIENCES.find((exp) => exp.current);

export const getExperienceById = (id: number) =>
  EXPERIENCES.find((exp) => exp.id === id);
