"use client";

import { useEffect } from "react";

export function usePerformanceMonitor() {
  useEffect(() => {
    if (typeof window === "undefined" || process.env.NODE_ENV !== "production")
      return;

    // Report Web Vitals
    const reportWebVitals = (metric: any) => {
      console.log(metric);
      // You can send to analytics here
    };

    // Core Web Vitals - using Performance API
    if ("PerformanceObserver" in window && "performance" in window) {
      // Measure page load metrics
      window.addEventListener("load", () => {
        const perfData = performance.getEntriesByType("navigation")[0] as any;
        if (perfData) {
          reportWebVitals({
            name: "page-load",
            value: perfData.loadEventEnd - perfData.fetchStart,
          });
        }
      });
    }

    // Performance Observer for Long Tasks
    if ("PerformanceObserver" in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.duration > 50) {
              console.warn("Long task detected:", entry);
            }
          }
        });

        observer.observe({ entryTypes: ["longtask"] });

        return () => observer.disconnect();
      } catch (e) {
        // PerformanceObserver not supported
      }
    }
  }, []);
}
