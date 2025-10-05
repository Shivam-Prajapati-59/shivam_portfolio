"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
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
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [lightOpacity, setLightOpacity] = useState(1);
  const [darkOpacity, setDarkOpacity] = useState(0);
  const transitionRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? resolvedTheme : "light";

  // Handle theme transitions with opacity animation
  useEffect(() => {
    if (!mounted) return;

    if (transitionRef.current) {
      clearTimeout(transitionRef.current);
    }

    if (currentTheme === "dark") {
      // Fade to dark
      setLightOpacity(0);
      setDarkOpacity(1);
    } else {
      // Fade to light
      setLightOpacity(1);
      setDarkOpacity(0);
    }
  }, [currentTheme, mounted]);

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
      <div className={`w-full h-screen bg-gray-200 ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-screen overflow-hidden ${className}`}>
      {/* Light theme image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{ opacity: lightOpacity }}
        transition={{
          duration: transitionDuration / 1000,
          ease: "easeInOut",
        }}
      >
        <Image
          src={villageLight}
          alt={alt}
          fill
          className="w-full h-full object-cover"
          priority
          quality={95}
          sizes="100vw"
        />
      </motion.div>

      {/* Dark theme image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{ opacity: darkOpacity }}
        transition={{
          duration: transitionDuration / 1000,
          ease: "easeInOut",
        }}
      >
        <Image
          src={villageDark}
          alt={alt}
          fill
          className="w-full h-full object-cover"
          priority
          quality={95}
          sizes="100vw"
        />
      </motion.div>

      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10 pointer-events-none z-10" />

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

      {/* Content overlay */}
      <motion.div
        className="relative z-20 w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.2,
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
