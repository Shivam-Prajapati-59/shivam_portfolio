import { GraduationCapIcon } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const EducationCard = () => {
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
            className="w-9 h-9 rounded-full bg-green-300 flex items-center justify-center shadow-lg"
            whileHover={{
              scale: 1.1,
              rotate: 5,
              boxShadow: "0 10px 25px rgba(16, 185, 129, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <motion.div
              animate={{
                rotate: [0, -10, 10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              <GraduationCapIcon
                className="w-5 h-5 text-green-800"
                strokeWidth={2.5}
              />
            </motion.div>
          </motion.div>
          <motion.h3
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-wider"
            style={{
              textShadow:
                "0 0 10px rgba(16, 185, 129, 0.7), 1px 1px 2px rgba(0, 0, 0, 0.8)",
              filter: "contrast(1.3) brightness(1.2)",
            }}
            whileHover={{
              scale: 1.02,
              textShadow:
                "0 0 20px rgba(16, 185, 129, 0.9), 2px 2px 4px rgba(0, 0, 0, 0.8)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Education
          </motion.h3>
        </motion.div>

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.p
            className="text-white text-lg sm:text-xl lg:text-2xl space-y-2"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.span
              className="block font-semibold"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              whileHover={{
                x: 5,
                color: "#10b981",
              }}
            >
              B.E in Information Technology
            </motion.span>

            <motion.span
              className="block text-sm sm:text-base lg:text-lg text-gray-200 mt-1 "
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              whileHover={{
                x: 5,
                color: "#ffffff",
              }}
            >
              Thakur College of Engineering, Mumbai, India
            </motion.span>

            <motion.span
              className="block text-sm sm:text-base lg:text-lg text-green-400 mt-4 font-bold italic"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              whileHover={{
                x: 5,
                color: "#a855f7",
                scale: 1.05,
              }}
            >
              <motion.span
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                2022 - present
              </motion.span>
            </motion.span>
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default EducationCard;
