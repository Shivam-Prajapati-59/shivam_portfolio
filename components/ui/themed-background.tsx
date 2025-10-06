"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import villageDark from "@/public/samurai-dark.webp";
import villageLight from "@/public/samurai-light.webp";
import { ThemeToggle } from "./theme-toggle";

interface ThemedBackgroundProps {
  alt?: string;
  className?: string;
  children?: React.ReactNode;
  transitionDuration?: number;
  showThemeToggle?: boolean;
  themeTogglePosition?:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";
}

export function ThemedBackground({
  alt = "Background",
  className = "",
  children,
  transitionDuration = 1000,
  showThemeToggle = true,
  themeTogglePosition = "top-right",
}: ThemedBackgroundProps) {
  const { resolvedTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionRef = useRef<NodeJS.Timeout | null>(null);
  const textUpdateRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get the actual current theme, with fallback
  const currentTheme = mounted ? resolvedTheme || theme || "dark" : "dark";
  const isDarkMode = currentTheme === "dark";

  // Handle theme transitions with improved synchronization
  useEffect(() => {
    if (!mounted) return;

    // Clear any pending transitions
    if (transitionRef.current) {
      clearTimeout(transitionRef.current);
    }
    if (textUpdateRef.current) {
      clearTimeout(textUpdateRef.current);
    }

    // Start transition
    setIsTransitioning(true);

    // Immediately apply text color changes to prevent flashing
    applyTextColorTransition(isDarkMode, transitionDuration);

    // Reset transition state after animation completes
    transitionRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, transitionDuration);

    return () => {
      if (transitionRef.current) clearTimeout(transitionRef.current);
      if (textUpdateRef.current) clearTimeout(textUpdateRef.current);
    };
  }, [currentTheme, mounted, transitionDuration, isDarkMode]);

  // Optimized text color transition function - only for .text-white
  const applyTextColorTransition = useCallback(
    (isDark: boolean, duration: number) => {
      // Only target .text-white elements
      const elements = document.querySelectorAll(".text-white");

      elements.forEach((element) => {
        const htmlElement = element as HTMLElement;

        // Apply smooth transition
        htmlElement.style.transition = `color ${duration}ms cubic-bezier(0.4, 0, 0.2, 1), text-shadow ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;

        // Set the appropriate color based on theme
        if (isDark) {
          htmlElement.style.color = "rgb(255, 255, 255)";
        } else {
          htmlElement.style.color = "rgb(0, 0, 0)";
        }
      });
    },
    []
  );

  // Position classes helper
  const getTogglePositionClasses = useCallback(() => {
    const positions = {
      "top-left": "top-4 left-4 sm:top-6 sm:left-6",
      "top-right": "top-4 right-4 sm:top-6 sm:right-6",
      "bottom-left": "bottom-4 left-4 sm:bottom-6 sm:left-6",
      "bottom-right": "bottom-4 right-4 sm:bottom-6 sm:right-6",
    };
    return positions[themeTogglePosition];
  }, [themeTogglePosition]);

  if (!mounted) {
    return (
      <div className={`w-full h-screen bg-gray-900 ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-screen overflow-hidden ${className}`}>
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0 w-full h-full">
        {/* Light theme image */}
        <AnimatePresence mode="sync">
          <motion.div
            key={isDarkMode ? "dark-bg" : "light-bg"}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: transitionDuration / 1000,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            <Image
              src={isDarkMode ? villageDark : villageLight}
              alt={alt}
              fill
              className="w-full h-full object-cover"
              priority
              quality={95}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Fallback images for smooth transition */}
        <div className="absolute inset-0 w-full h-full -z-10">
          <Image
            src={villageLight}
            alt="Light background"
            fill
            className="w-full h-full object-cover"
            priority
            quality={85}
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 w-full h-full -z-10">
          <Image
            src={villageDark}
            alt="Dark background"
            fill
            className="w-full h-full object-cover"
            priority
            quality={85}
            sizes="100vw"
          />
        </div>
      </div>

      {/* Dynamic overlay that adapts to theme */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        animate={{
          background: isDarkMode
            ? "linear-gradient(to bottom, rgba(0,0,0,0.05), transparent, rgba(0,0,0,0.1))"
            : "linear-gradient(to bottom, rgba(0,0,0,0.02), transparent, rgba(0,0,0,0.05))",
        }}
        transition={{
          duration: transitionDuration / 1000,
          ease: [0.4, 0, 0.2, 1],
        }}
      />

      {/* Theme toggle */}
      {showThemeToggle && (
        <motion.div
          className={`absolute ${getTogglePositionClasses()} z-30`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.3,
            duration: 0.4,
            ease: [0.68, -0.55, 0.265, 1.55],
          }}
        >
          <ThemeToggle />
        </motion.div>
      )}

      {/* Content overlay with theme-aware text color */}
      <motion.div
        className={`relative z-20 w-full h-full transition-colors duration-${transitionDuration}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.2,
          duration: 0.6,
          ease: "easeOut",
        }}
        style={{
          // Global color transition CSS variable
          ["--theme-transition-duration" as string]: `${transitionDuration}ms`,
        }}
      >
        {children}
      </motion.div>

      {/* Global style injection for smooth text transitions - only for .text-white */}
      <style jsx global>{`
        .text-white {
          transition: color ${transitionDuration}ms cubic-bezier(0.4, 0, 0.2, 1),
            text-shadow ${transitionDuration}ms cubic-bezier(0.4, 0, 0.2, 1) !important;
        }

        /* Ensure dark mode text stays white */
        .dark .text-white {
          color: rgb(255, 255, 255) !important;
        }

        /* Ensure light mode text turns black */
        .light .text-white {
          color: rgb(0, 0, 0) !important;
        }

        /* Prevent text flashing during transitions */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
    </div>
  );
}
