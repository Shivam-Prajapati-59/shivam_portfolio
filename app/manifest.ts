import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shivam Prajapati - Full Stack Developer Portfolio",
    short_name: "Shivam Portfolio",
    description:
      "Experienced Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#10b981",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/samurai-dark.webp",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/samurai-dark.webp",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
