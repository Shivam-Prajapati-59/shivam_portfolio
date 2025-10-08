"use client";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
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

        <div className="relative z-10 flex flex-col items-center justify-center space-y-6 max-w-md w-full mx-4">
          {/* GIF Loader */}
          <div className="flex flex-col items-center space-y-6">
            <Image
              src="/new_assets/newcodlaoder.gif"
              alt="Loading..."
              width={280}
              height={280}
              className="object-contain"
              priority
              unoptimized
            />
            <div className="text-2xl font-semibold text-foreground/90">
              {loadingText}
            </div>
          </div>

          {/* Clean minimal progress bar */}
          <div className="w-full space-y-3">
            <div className="relative w-full h-2 bg-muted/30 rounded-full overflow-visible">
              {/* White progress fill */}
              <div
                className="h-full bg-white rounded-full transition-all duration-300 ease-out shadow-sm"
                style={{ width: `${loadingProgress}%` }}
              />
              {/* Progress indicator circle at the tip */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-background shadow-lg transition-all duration-300 ease-out"
                style={{
                  left: `calc(${loadingProgress}% - 8px)`,
                  opacity: loadingProgress > 0 ? 1 : 0,
                }}
              />
            </div>
            <div className="text-center">
              <span className="text-sm font-semibold text-foreground/80 tabular-nums">
                {Math.round(loadingProgress)}%
              </span>
            </div>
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
