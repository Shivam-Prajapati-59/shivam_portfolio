"use client";

import { useState, useEffect, useRef } from "react";

interface UseLoadingProgressOptions {
  minLoadTime?: number;
  updateInterval?: number;
  loadingTexts?: readonly string[];
}

export function useLoadingProgress(options: UseLoadingProgressOptions = {}) {
  const {
    minLoadTime = 2000,
    updateInterval = 100,
    loadingTexts = [
      "Initializing...",
      "Loading components...",
      "Preparing assets...",
      "Loading images...",
      "Almost ready...",
      "Finalizing...",
    ],
  } = options;

  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState(loadingTexts[0]);
  const pageLoadedRef = useRef(false);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    let currentProgress = 0;
    let textIndex = 0;
    let intervalId: NodeJS.Timeout;

    const updateProgress = () => {
      if (currentProgress < 100) {
        // Different loading speeds for different phases
        let increment;
        if (currentProgress < 20) {
          increment = Math.random() * 8 + 2; // Fast start
        } else if (currentProgress < 60) {
          increment = Math.random() * 6 + 1; // Medium
        } else if (currentProgress < 85) {
          increment = Math.random() * 4 + 0.5; // Slow
        } else if (!pageLoadedRef.current) {
          // Slow down near the end if page hasn't loaded yet
          increment = Math.random() * 0.5 + 0.1;
        } else {
          // Speed up to 100 once page is loaded
          increment = Math.random() * 5 + 2;
        }

        currentProgress = Math.min(currentProgress + increment, 100);
        setProgress(currentProgress);

        // Update loading text based on progress
        const newTextIndex = Math.min(
          Math.floor((currentProgress / 100) * loadingTexts.length),
          loadingTexts.length - 1
        );
        if (newTextIndex !== textIndex) {
          textIndex = newTextIndex;
          setLoadingText(loadingTexts[textIndex]);
        }

        // If we've reached 100%, ensure we show "Ready!" and hide loading
        if (currentProgress >= 100) {
          setProgress(100);
          setLoadingText("Ready!");

          // Wait for minimum load time, then hide
          const elapsed = Date.now() - startTimeRef.current;
          const remainingTime = Math.max(0, minLoadTime - elapsed);

          setTimeout(() => {
            setTimeout(() => {
              setIsLoading(false);
            }, 500); // Extra delay to show 100% completion
          }, remainingTime);
        }
      }
    };

    intervalId = setInterval(updateProgress, updateInterval);

    const handlePageLoad = () => {
      pageLoadedRef.current = true;

      // Check if all images are loaded
      const images = document.querySelectorAll("img");
      const totalImages = images.length;

      if (totalImages === 0) {
        return;
      }

      let loadedImages = 0;
      const checkAllLoaded = () => {
        loadedImages++;
        if (loadedImages >= totalImages) {
          pageLoadedRef.current = true;
        }
      };

      images.forEach((img) => {
        if (img.complete) {
          checkAllLoaded();
        } else {
          img.addEventListener("load", checkAllLoaded);
          img.addEventListener("error", checkAllLoaded);
        }
      });
    };

    if (document.readyState === "complete") {
      handlePageLoad();
    } else {
      window.addEventListener("load", handlePageLoad);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener("load", handlePageLoad);
    };
  }, [minLoadTime, updateInterval, loadingTexts]);

  return { isLoading, progress, loadingText };
}
