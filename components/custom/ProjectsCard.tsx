import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code,
  ExternalLink,
  FolderSymlink,
  Github,
} from "lucide-react";
import { useTheme } from "next-themes";

const Projects = [
  {
    id: 1,
    title: "Intelli-Mind",
    image: "/new_assets/intelli-mind.png",
    description:
      "A practice interview platform with AI,coding interview questions, real-time problem-solving, and customized feedback.",
    techStack: [
      "Next.js",
      "PostgreSQL",
      "Tailwind CSS",
      "CodeMirror",
      "Piston API",
    ],
    liveLink: "https://intelli-mind.vercel.app/",
    githubRepo: "https://github.com/Shivam-Prajapati-59/Intelli-Mind",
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

const ProjectsCard = () => {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [mousePosition, setMousePosition] = React.useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = React.useState(false);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % Projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? Projects.length - 1 : prevIndex - 1
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  // Only show hover effect in light mode
  const isLightMode = theme === "light";

  const currentProject = Projects[currentIndex];

  return (
    <div
      className="w-full h-full relative p-3 sm:p-4 lg:p-6"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Hover light effect overlay - only in light mode */}
      {isLightMode && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-[5]"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovering ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: `radial-gradient(
      circle 250px at ${mousePosition.x}% ${mousePosition.y}%,
      rgba(255, 255, 255, 0.45) 0%,
      rgba(255, 255, 255, 0.25) 30%,
      rgba(255, 255, 255, 0.12) 60%,
      transparent 100%
    )`,
          }}
        />
      )}
      <motion.div
        className="relative z-10 h-full flex flex-col"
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
              className="w-9 h-9 rounded-full bg-indigo-300 flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <FolderSymlink
                className="w-5 h-5 text-indigo-800"
                strokeWidth={2.5}
              />
            </motion.div>
            <motion.h3
              className="text-4xl font-extrabold text-gray-100 tracking-wider"
              style={{
                textShadow:
                  "0 0 8px rgba(79,70,229,0.6), 0 2px 12px rgba(99,102,241,0.18), 1px 1px 2px rgba(0,0,0,0.6)",
                filter: "contrast(1.3) brightness(1.2)",
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Projects :
            </motion.h3>
          </motion.div>

          {/* Carousel Content */}
          <div className="flex-1 flex flex-col">
            {/* Project Info */}
            <motion.div
              className="relative flex items-center justify-center mb-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{ height: "11rem" }} /* Add fixed height */
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`project-image-${currentIndex}`}
                  src={currentProject.image}
                  alt={currentProject.title}
                  className="w-full h-44 object-cover rounded-lg shadow-lg absolute top-0 left-0" /* Added absolute positioning */
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                />
              </AnimatePresence>

              {/* Project Links Overlay */}
              <motion.div
                className="absolute top-2 right-2 flex gap-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <motion.a
                  href={currentProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-gray-100 hover:bg-black/80 transition-all duration-200"
                  title="Live Demo"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={currentProject.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-gray-100 hover:bg-black/80 transition-all duration-200"
                  title="GitHub Repository"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Github className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </motion.div>
            <motion.div
              className="flex-1 mb-4 relative" /* Added relative */
              style={{ minHeight: "100px" }} /* Add minimum height */
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-3">
                <AnimatePresence mode="wait">
                  <motion.h4
                    key={`project-title-${currentIndex}`} // Ensure unique key
                    className={`text-xl font-bold ${
                      isLightMode ? "text-gray-900" : "text-white"
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {currentProject.title}
                  </motion.h4>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={`project-description-${currentIndex}`}
                  className={`mb-4 text-sm leading-relaxed font-medium ${
                    isLightMode ? "text-gray-800" : "text-white"
                  }`}
                  initial={{ opacity: 0 }} /* Changed from y:10 */
                  animate={{ opacity: 1 }} /* Removed y animation */
                  exit={{ opacity: 0 }} /* Changed from y:-10 */
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {currentProject.description}
                </motion.p>
              </AnimatePresence>

              {/* Tech Stack - Simplified Animation */}
              <div className="h-8 overflow-hidden">
                {" "}
                {/* Fixed height container */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`tech-stack-${currentIndex}`}
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {currentProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-1 text-xs rounded-md backdrop-blur-sm border shadow-sm ${
                          isLightMode
                            ? "bg-gray-900/10 text-gray-900 border-gray-900/20"
                            : "bg-white/10 text-white border-white/20"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>{" "}
            {/* Carousel Controls */}
            <div className="h-10">
              {" "}
              {/* Fixed height container */}
              <motion.div
                className="flex items-center justify-between"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <motion.button
                  onClick={prevProject}
                  className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>

                {/* Indicators */}
                <div className="flex gap-2">
                  {Projects.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        index === currentIndex
                          ? "bg-white"
                          : "bg-white/30 hover:bg-white/50"
                      }`}
                      whileHover={{ scale: 1.5 }}
                      whileTap={{ scale: 0.8 }}
                      animate={{
                        scale: index === currentIndex ? 1.2 : 1,
                        opacity: index === currentIndex ? 1 : 0.6,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 20,
                        duration: 0.2,
                      }}
                    />
                  ))}
                </div>

                <motion.button
                  onClick={nextProject}
                  className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectsCard;
