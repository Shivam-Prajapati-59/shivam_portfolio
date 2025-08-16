import { Briefcase } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Superdev Fellowship",
    duration: "July 2025 - Present",
    company: "",
    location: "",
    description:
      "Currently building projects in Rust, Anchor, and Solana to gain more knowledge about decentralized application development.",
  },
  // Add more experience objects if needed
  {
    title: "Full Stack Intern",
    duration: "April 2025 - July 2025",
    company: "Uknowva HRMS",
    location: "Mumbai, India",
    description:
      "During my internship, I worked on web applications using Next.js and Node.js. Tested and calibrated the OCR models for accuracy and speed, improving recognition reliability of documents in real-world environments.",
  },
];

const ExperienceCard = () => {
  return (
    <motion.div
      className="w-full h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center gap-2 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="w-9 h-9 rounded-full bg-cyan-300 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Briefcase className="w-6 h-6 text-cyan-800" strokeWidth={2.5} />
          </motion.div>
          <motion.h3
            className="text-4xl font-extrabold text-white tracking-wider"
            style={{
              textShadow:
                "0 0 10px rgba(16, 185, 129, 0.7), 1px 1px 2px rgba(0, 0, 0, 0.8)",
              filter: "contrast(1.3) brightness(1.2)",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Experience
          </motion.h3>
        </motion.div>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="flex-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.3 + index * 0.2,
              ease: "easeOut",
            }}
            whileHover={{ x: 5 }}
          >
            <motion.div
              className="text-white mb-2 flex flex-row items-center justify-between gap-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <motion.h1
                whileHover={{ x: 3 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                {exp.title}
              </motion.h1>
              <motion.p
                className="text-sm text-white/80"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {exp.duration}
              </motion.p>
            </motion.div>
            <motion.p
              className="text-sm text-white/90"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.2 }}
              whileHover={{ x: 3 }}
            >
              {exp.company && exp.location
                ? `${exp.company} | ${exp.location}`
                : null}
            </motion.p>
            <motion.p
              className="text-white mt-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.2 }}
              whileHover={{ scale: 1.01 }}
            >
              {exp.description}
            </motion.p>
            {index !== experiences.length - 1 && (
              <motion.hr
                className="my-4 border-t border-gray-300"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + index * 0.2,
                  ease: "easeInOut",
                }}
                whileHover={{ scaleY: 2 }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
