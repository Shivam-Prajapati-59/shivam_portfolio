"use client";

import React from "react";
import { User } from "lucide-react";
import { motion } from "framer-motion";

const AboutMeCard = () => {
  return (
    <div className="w-full h-full">
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center gap-2 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            className="w-9 h-9 rounded-full bg-blue-300 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1, rotate: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <User className="w-6 h-6 text-blue-800" strokeWidth={2.5} />
          </motion.div>
          <motion.h3
            className="text-4xl font-extrabold text-gray-50 tracking-wider"
            style={{
              textShadow:
                "0 0 8px rgba(59,130,246,0.6), 0 2px 12px rgba(37,99,235,0.18), 1px 1px 2px rgba(0,0,0,0.6)",
              // blue-500 glow + subtle blue-600 depth
              filter: "contrast(1.2) brightness(1.1)",
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            About Me :
          </motion.h3>
        </motion.div>

        {/* Content - 2 Column Grid */}
        <motion.div
          className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { text: "Full stack Developer", color: "#87CEEB" },
            { text: "@ETHGlobal 2025 FileCoin Track Winner", color: "#FFB347" },
            { text: "Based in Mumbai, India", color: "#FFB6C1" },
            {
              text: "Builds scalable apps with React, Next, Node",
              color: "#F0E68C",
            },
            { text: "Loves AI, Cloud & Web3", color: "#DDA0DD" },
            {
              text: "I Speak Fluent TypeScript—and Sarcasm",
              color: "#98FB98",
            },
          ].map(({ text, color }, index) => (
            <motion.p
              key={index}
              className="font-semibold break-words text-[1.29rem] transition-all duration-300"
              style={{
                color,
                textShadow: `0 0 6px ${color}66, 1px 1px 2px rgba(0, 0, 0, 0.6)`,
                filter: "contrast(1.1) brightness(1.05)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.6 + index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.05,
                textShadow: `0 0 12px ${color}99, 2px 2px 4px rgba(0, 0, 0, 0.8)`,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.98 }}
            >
              {text}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AboutMeCard;
