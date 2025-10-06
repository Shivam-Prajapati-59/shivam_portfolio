// Animation durations (in milliseconds)
export const ANIMATION = {
  THEME_TRANSITION: 3000,
  LOADING_MIN_TIME: 2000,
  LOADING_UPDATE_INTERVAL: 100,
  CARD_HOVER_DURATION: 0.2,
  STAGGER_DELAY: 0.1,
  PAGE_FADE_DURATION: 0.8,
} as const;

// Breakpoints
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
} as const;

// Loading texts
export const LOADING_TEXTS = [
  "Initializing...",
  "Loading components...",
  "Preparing assets...",
  "Loading images...",
  "Almost ready...",
  "Finalizing...",
] as const;

// Social links
export const SOCIAL_LINKS = {
  LINKEDIN: "https://www.linkedin.com/in/shivam-prajapati12/",
  TWITTER: "https://x.com/Shivamp69_",
  GITHUB: "https://github.com/Shivam-Prajapati-59",
  RESUME:
    "https://drive.google.com/file/d/1Hk4cZfMs3ZXc78CjqX6tLm2gCe53I8br/view?usp=sharing",
  EMAIL: "mailto:workshivam00@gmail.com",
  WEBSITE: "https://www.theshivam.tech/",
} as const;

// GitHub username
export const GITHUB_USERNAME = "Shivam-Prajapati-59" as const;

// Color palette
export const COLORS = {
  PRIMARY: "#10b981",
  SECONDARY: "#3b82f6",
  ACCENT: "#8b5cf6",
  DANGER: "#ef4444",
} as const;

// Grid configuration
export const GRID = {
  COLS_MOBILE: 2,
  COLS_TABLET: 6,
  COLS_DESKTOP_MD: 10,
  COLS_DESKTOP_LG: 14,
} as const;

// Audio settings
export const AUDIO = {
  THEME_TOGGLE_VOLUME: 0.5,
  THEME_TOGGLE_PLAYBACK_RATE: 0.75,
  THEME_TOGGLE_PATH: "/new_assets/samurai.mp3",
} as const;
