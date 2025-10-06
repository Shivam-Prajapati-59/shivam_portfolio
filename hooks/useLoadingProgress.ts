"use client";

import { useState, useEffect } from "react";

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

  useEffect(() => {
    let currentProgress = 0;
    let textIndex = 0;

    const updateProgress = () => {
      if (currentProgress < 100) {
        // Different loading speeds for different phases
        let increment;
        if (currentProgress < 20)
          increment = Math.random() * 8 + 2; // Fast start
        else if (currentProgress < 60)
          increment = Math.random() * 6 + 1; // Medium
        else if (currentProgress < 90)
          increment = Math.random() * 4 + 0.5; // Slow
        else increment = Math.random() * 2 + 0.2; // Very slow near end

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
      }
    };

    const interval = setInterval(updateProgress, updateInterval);

    const handlePageLoad = () => {
      const startTime = Date.now();

      const finishLoading = () => {
        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(0, minLoadTime - elapsed);

        setTimeout(() => {
          setProgress(100);
          setLoadingText("Ready!");
          setTimeout(() => setIsLoading(false), 300);
        }, remainingTime);
      };

      // Check if all images are loaded
      const images = document.querySelectorAll("img");
      const totalImages = images.length;

      if (totalImages === 0) {
        finishLoading();
        return;
      }

      let loadedImages = 0;
      const checkAllLoaded = () => {
        loadedImages++;
        if (loadedImages >= totalImages) {
          finishLoading();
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
      clearInterval(interval);
      window.removeEventListener("load", handlePageLoad);
    };
  }, [minLoadTime, updateInterval, loadingTexts]);

  return { isLoading, progress, loadingText };
}
