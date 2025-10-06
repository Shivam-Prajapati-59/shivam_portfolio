"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Award, Code, Zap } from "lucide-react";

const Achievements = [
  {
    id: 1,
    title: "@ETHGlobal 2025 Winner",
    icon: (
      <Code
        className="w-5 h-5 text-indigo-500"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    ),
    description: "2nd place on Filecoin Track",
  },
  {
    id: 2,
    title: "Hackanova 4.0 Finalist",
    icon: (
      <Trophy
        className="w-5 h-5 text-red-600"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    ),
    description: "Top finalist — 300+ teams",
  },
  {
    id: 3,
    title: "Mind's Eye Winner",
    icon: (
      <Award
        className="w-5 h-5 text-yellow-500"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    ),
    description: "1st place · EdTech",
  },
  {
    id: 4,
    title: "LeetCode — 300+",
    icon: (
      <Zap
        className="w-5 h-5 text-violet-500"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    ),
    description: "300+ problems solved",
  },
];

const AchievementsCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % Achievements.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? Achievements.length - 1 : prevIndex - 1
    );
  };

  const currentProject = Achievements[currentIndex];

  return (
    <motion.div
      className="w-full h-full flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative z-10 h-full flex flex-col min-h-0">
        {/* Header */}
        <motion.div
          className="flex items-center gap-2 mb-3 flex-shrink-0"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="w-9 h-9 rounded-full bg-pink-300 flex items-center justify-center shadow-lg flex-shrink-0"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Trophy className="w-5 h-5 text-pink-800" strokeWidth={2.5} />
          </motion.div>
          <motion.h3
            className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-50 tracking-wider truncate"
            style={{
              textShadow:
                "0 0 8px rgba(236,72,153,0.65), 0 2px 12px rgba(236,72,153,0.18), 1px 1px 2px rgba(0,0,0,0.6)",
              filter: "contrast(1.3) brightness(1.2)",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Achievements :
          </motion.h3>
        </motion.div>

        {/* Achievements List */}
        <div className="flex-1 overflow-hidden relative space-y-4">
          {Achievements.map((achievement, index) => (
            <AnimatePresence initial={false} key={achievement.id}>
              <motion.div
                className="flex items-center justify-between p-1 px-4 bg-white/10 backdrop-blur-md rounded-lg shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center gap-4">
                  {achievement.icon}
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-white">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AchievementsCard;
