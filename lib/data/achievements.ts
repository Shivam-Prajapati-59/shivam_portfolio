import { ReactNode } from "react";

export interface Achievement {
  id: number;
  title: string;
  icon: ReactNode;
  description: string;
  year?: string;
}

export const getAchievementsData = (icons: {
  ethglobal: ReactNode;
  hackanova: ReactNode;
  mindsEye: ReactNode;
  leetcode: ReactNode;
}): Achievement[] => [
  {
    id: 1,
    title: "@ETHGlobal 2025 Winner",
    icon: icons.ethglobal,
    description: "2nd place on Filecoin Track",
    year: "2025",
  },
  {
    id: 2,
    title: "Hackanova 4.0 Finalist",
    icon: icons.hackanova,
    description: "Top finalist — 300+ teams",
    year: "2024",
  },
  {
    id: 3,
    title: "Mind's Eye Winner",
    icon: icons.mindsEye,
    description: "1st place · EdTech",
    year: "2024",
  },
  {
    id: 4,
    title: "LeetCode — 300+",
    icon: icons.leetcode,
    description: "300+ problems solved",
  },
];
