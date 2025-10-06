"use client";
import { useState, useEffect, useMemo } from "react";
import GridContainer from "@/components/custom/GridContainer";
import { ThemedBackground } from "@/components/ui/themed-background";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { useLoadingProgress } from "@/hooks/useLoadingProgress";
import { ANIMATION, LOADING_TEXTS } from "@/lib/constants";
import { randomBetween } from "@/lib/utils";

export default function Home() {
  const {
    isLoading,
    progress: loadingProgress,
    loadingText,
  } = useLoadingProgress({
    minLoadTime: ANIMATION.LOADING_MIN_TIME,
    updateInterval: ANIMATION.LOADING_UPDATE_INTERVAL,
    loadingTexts: LOADING_TEXTS,
  });

  const [isClient, setIsClient] = useState(false);

  // Generate consistent particle positions with useMemo
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, () => ({
        left: randomBetween(0, 100),
        top: randomBetween(0, 100),
        delay: randomBetween(0, 3),
        duration: randomBetween(2, 4),
      })),
    []
  );

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

        {/* Floating particles effect - only render on client */}
        {isClient && (
          <div className="absolute inset-0 overflow-hidden">
            {particles.map((particle, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-primary/20 rounded-full animate-pulse"
                style={{
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  animationDelay: `${particle.delay}s`,
                  animationDuration: `${particle.duration}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center space-y-8 max-w-sm w-full mx-4">
          {/* Logo with pulse animation */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              <div
                className="absolute inset-2 w-12 h-12 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin"
                style={{
                  animationDirection: "reverse",
                  animationDuration: "1.5s",
                }}
              />
            </div>
            <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">
              Portfolio
            </div>
          </div>

          {/* Enhanced progress bar */}
          <div className="w-full space-y-4">
            <div className="relative w-full h-3 bg-muted/50 rounded-full overflow-hidden backdrop-blur-sm border border-primary/10">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10" />

              {/* Progress fill with gradient */}
              <div
                className="relative h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500 ease-out shadow-lg"
                style={{ width: `${loadingProgress}%` }}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
              </div>

              {/* Progress indicator dot */}
              <div
                className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-2 border-background shadow-lg transition-all duration-500 ease-out"
                style={{
                  left: `calc(${loadingProgress}% - 8px)`,
                  opacity: loadingProgress > 2 ? 1 : 0,
                }}
              />
            </div>

            {/* Progress info */}
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground font-medium animate-pulse">
                {loadingText}
              </span>
              <span className="text-primary font-bold tabular-nums">
                {Math.round(loadingProgress)}%
              </span>
            </div>
          </div>

          {/* Loading tips or quotes */}
          <div className="text-center space-y-2">
            <p className="text-xs text-muted-foreground/80 animate-pulse">
              Crafting amazing experiences...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="animate-[fadeIn_0.8s_ease-out_forwards] opacity-0 overflow-x-hidden">
        <ThemedBackground
          alt="Village background"
          className="h-screen w-screen"
          transitionDuration={ANIMATION.THEME_TRANSITION}
          showThemeToggle={true}
          themeTogglePosition="top-right"
        >
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 z-10 pointer-events-none" />

          {/* Scrollable content overlay with hidden scrollbar */}
          <div className="absolute inset-0 z-20 overflow-y-auto overflow-x-hidden scrollbar-hide">
            <div className="min-h-full flex items-start justify-center lg:px-30 lg:py-5 md:px-3 md:py-3 px-2 py-2">
              {/* Grid Container of Cards */}
              <GridContainer />
            </div>
          </div>

          <style jsx>{`
            .scrollbar-hide {
              /* Hide scrollbar for Chrome, Safari and Opera */
              -webkit-scrollbar: none;
              /* Hide scrollbar for IE, Edge and Firefox */
              -ms-overflow-style: none;
              scrollbar-width: none;
            }

            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(10px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            .animate-reverse {
              animation-direction: reverse;
            }
          `}</style>

          {/* Structured Data for SEO */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Shivam Prajapati",
                jobTitle: "Full Stack Developer",
                description:
                  "Experienced Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies",
                url: "https://www.theshivam.tech/",
                sameAs: [
                  "https://github.com/Shivam-Prajapati-59",
                  "https://linkedin.com/in/shivam-prajapati12",
                  "https://x.com/Shivamp69_",
                ],
                knowsAbout: [
                  "React",
                  "Next.js",
                  "JavaScript",
                  "TypeScript",
                  "Node.js",
                  "Full Stack Development",
                  "Web Development",
                  "Software Engineering",
                ],
                alumniOf: {
                  "@type": "EducationalOrganization",
                  name: "Your University/College Name",
                },
                hasOccupation: {
                  "@type": "Occupation",
                  name: "Full Stack Developer",
                  occupationalCategory: "15-1254.00",
                  description:
                    "Develops both front-end and back-end portions of websites and web applications",
                },
                mainEntityOfPage: {
                  "@type": "WebPage",
                  "@id": "https://www.theshivam.tech/",
                },
              }),
            }}
          />
        </ThemedBackground>
      </div>
    </ErrorBoundary>
  );
}
