import React from "react";
import { motion, easeOut, easeInOut } from "framer-motion";
import { Swords, Server, FileJson, Bug, PaletteIcon } from "lucide-react";

const skillsData = [
  {
    name: "Frontend",
    icon: <PaletteIcon className="w-4 h-5 text-pink-400" />,
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    bgColor: "bg-blue-500/10",
  },
  {
    name: "Backend",
    icon: <Server className="w-4 h-5 text-cyan-300" />,
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    bgColor: "bg-red-500/10",
  },
  {
    name: "Language",
    icon: <FileJson className="w-4 h-5 text-indigo-400" />,
    skills: ["C++", "JavaScript", "TypeScript", "Rust"],
    bgColor: "bg-yellow-500/10",
  },
  {
    name: "DevOps",
    icon: <Bug className="w-4 h-5 text-amber-300" />,
    skills: ["Docker", "Vercel", "AWS", "CI/CD"],
    bgColor: "bg-yellow-500/10",
  },
];

const SkillsCard = () => {
  // Samurai sword slash animation variants
  const slashVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      pathLength: 1,
      opacity: [0, 1, 0],
      scale: [0.8, 1.2, 1],
      transition: {
        duration: 0.8,
        ease: easeInOut,
        times: [0, 0.5, 1],
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
        staggerChildren: 0.1,
      },
    },
  };

  // New micro-animation variants
  const skillCardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: easeOut,
      },
    },
    hover: {
      y: -4,
      scale: 1.02,
      boxShadow:
        "0 8px 25px rgba(255, 255, 255, 0.1), 0 0 20px rgba(59, 130, 246, 0.15)",
      transition: {
        duration: 0.2,
        ease: easeOut,
      },
    },
  };

  const skillItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: easeOut,
      },
    },
    hover: {
      x: 4,
      textShadow: "0 0 8px rgba(255, 255, 255, 0.3)",
      transition: {
        duration: 0.2,
        ease: easeOut,
      },
    },
  };

  const iconVariants = {
    hover: {
      rotate: 10,
      scale: 1.1,
      filter: "drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))",
      transition: {
        duration: 0.2,
        ease: easeOut,
      },
    },
  };

  return (
    <motion.div
      className="w-full h-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative z-10 h-full flex flex-col">
        {/* Header with Samurai Styling */}
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="w-10 h-10 rounded-full bg-red-300/80 flex items-center justify-center shadow-lg relative overflow-hidden"
            whileHover={{
              scale: 1.1,
              rotate: 360,
              boxShadow: "0 0 25px rgba(239, 68, 68, 0.4)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Swords className="w-5 h-5 text-red-800" strokeWidth={2.5} />

            {/* Samurai slash effect */}
            <motion.svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 40 40"
              initial="hidden"
              whileHover="visible"
            >
              <motion.path
                d="M8 8 L32 32 M32 8 L8 32"
                stroke="rgba(239, 68, 68, 0.7)"
                strokeWidth="2"
                fill="none"
                variants={slashVariants}
              />
            </motion.svg>
          </motion.div>

          <motion.h3
            className="text-4xl font-bold text-white tracking-wide"
            style={{
              textShadow:
                "0 0 8px rgba(239, 68, 68, 0.6), 1px 1px 2px rgba(0, 0, 0, 0.7)",
            }}
            whileHover={{
              scale: 1.02,
              textShadow:
                "0 0 15px rgba(239, 68, 68, 0.8), 2px 2px 4px rgba(0, 0, 0, 0.8)",
            }}
          >
            Skills
          </motion.h3>
        </motion.div>

        {/* Skills Grid - 3 Columns */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          variants={containerVariants}
        >
          {skillsData.map((category, index) => (
            <motion.div
              key={category.name}
              className={`mb-4 ${category.bgColor} rounded-lg p-4 shadow-lg backdrop-blur-sm border border-white/10 transition-all duration-200`}
              variants={skillCardVariants}
              whileHover="hover"
              custom={index}
              style={{
                background: `linear-gradient(135deg, ${
                  category.bgColor.includes("blue")
                    ? "rgba(59, 130, 246, 0.1)"
                    : category.bgColor.includes("red")
                    ? "rgba(239, 68, 68, 0.1)"
                    : "rgba(234, 179, 8, 0.1)"
                } 0%, rgba(255, 255, 255, 0.05) 100%)`,
              }}
            >
              <motion.div
                className="flex items-center gap-3 mb-2 text-white"
                whileHover="hover"
              >
                <motion.div variants={iconVariants}>{category.icon}</motion.div>
                <motion.span
                  className="text-md font-semibold transition-all duration-200"
                  whileHover={{
                    textShadow: "0 0 8px rgba(255, 255, 255, 0.5)",
                  }}
                >
                  {category.name}
                </motion.span>
              </motion.div>
              <motion.ul className="list-disc list-inside">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skill}
                    className="text-white cursor-pointer transition-all duration-200"
                    variants={skillItemVariants}
                    whileHover="hover"
                    initial="hidden"
                    animate="visible"
                    transition={{
                      delay: index * 0.1 + skillIndex * 0.05,
                    }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SkillsCard;
