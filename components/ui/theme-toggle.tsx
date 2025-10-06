"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ThemeToggleProps {
  onToggle?: (x: number, y: number) => void;
}

export function ThemeToggle({ onToggle }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme, resolvedTheme } = useTheme();

  // Create audio element ref for the sound effect
  const audioRef = useState(() => {
    if (typeof window !== "undefined") {
      const audio = new Audio("/new_assets/samurai.mp3");
      audio.volume = 0.5; // Set volume to 50%
      audio.playbackRate = 0.75;
      return audio;
    }
    return null;
  })[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show loading state while mounting to prevent hydration mismatch

  if (!mounted) {
    return (
      <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm shadow-lg border border-white/20 dark:border-black/20">
        <div className="w-6 h-6 animate-pulse bg-gray-300/50 rounded" />
      </div>
    );
  }

  // Use resolvedTheme to get the actual current theme (handles system preference)

  const currentTheme = resolvedTheme || theme;

  const isDark = currentTheme === "dark";

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    event.stopPropagation();

    const rect = event.currentTarget.getBoundingClientRect();

    const x = rect.left + rect.width / 2;

    const y = rect.top + rect.height / 2;

    // Play sound effect when theme is toggled
    if (audioRef) {
      audioRef.currentTime = 0; // Reset to start in case it's still playing
      audioRef.play().catch((error) => {
        // Handle autoplay restrictions gracefully
        console.log("Audio playback failed:", error);
      });
    }

    // Call onToggle before changing theme for proper transition origin

    if (onToggle) {
      onToggle(x, y);
    }

    // Toggle theme with a small delay to allow transition to start

    setTimeout(() => {
      setTheme(isDark ? "light" : "dark");
    }, 10);
  };

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative p-3 rounded-full bg-white/20 hover:bg-white/30 dark:bg-black/20 dark:hover:bg-black/30 backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-transparent shadow-lg border border-white/20 dark:border-black/20"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      whileHover={{
        scale: 1.05,

        boxShadow: "0 8px 25px rgba(0,0,0,0.15)",

        transition: { duration: 0.15 },
      }}
      whileTap={{
        scale: 0.95,

        transition: { duration: 0.08 },
      }}
      style={{
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0, opacity: 0 }}
              transition={{
                duration: 0.3,

                ease: [0.4, 0, 0.2, 1],

                opacity: { duration: 0.2 },
              }}
            >
              <Moon className="w-6 h-6 text-blue-100 drop-shadow-sm" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0, opacity: 0 }}
              transition={{
                duration: 0.3,

                ease: [0.4, 0, 0.2, 1],

                opacity: { duration: 0.2 },
              }}
            >
              <Sun className="w-6 h-6 text-yellow-300 drop-shadow-sm" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Enhanced ripple effect */}

      <motion.div
        className="absolute inset-0 rounded-full bg-white/20 dark:bg-black/20"
        initial={{ scale: 0, opacity: 0 }}
        whileTap={{
          scale: [0, 1.5, 2],

          opacity: [0, 0.3, 0],

          transition: { duration: 0.4, ease: "easeOut" },
        }}
        style={{ pointerEvents: "none" }}
      />
    </motion.button>
  );
}
