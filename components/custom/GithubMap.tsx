import React from "react";
import GitHubCalendar from "react-github-calendar";
import { motion } from "framer-motion";
import { GithubIcon } from "lucide-react";
import { GITHUB_USERNAME } from "@/lib/constants";

const GithubMap = () => {
  return (
    <div className="w-full h-full text-white ">
      {/* Header */}
      <motion.div
        className="flex items-center gap-2 mb-3 flex-shrink-0"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.div
          className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center shadow-lg flex-shrink-0"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <GithubIcon className="w-5 h-5 text-gray-800" strokeWidth={2.5} />
        </motion.div>
        <motion.h3
          className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-50 tracking-wider truncate"
          style={{
            textShadow:
              "0 0 10px rgba(255, 191, 0, 0.7), 1px 1px 2px rgba(0, 0, 0, 0.8)",
            filter: "contrast(1.3) brightness(1.2)",
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          GitHub Contributions :
        </motion.h3>
      </motion.div>
      <GitHubCalendar username={GITHUB_USERNAME} />
    </div>
  );
};

export default GithubMap;
