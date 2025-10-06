import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.theshivam.tech"),
  title: {
    default: "Shivam Prajapati - Full Stack Developer & Software Engineer",
    template: "%s | Shivam Prajapati Portfolio",
  },
  description:
    "Experienced Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. View my portfolio, projects, and achievements in software development.",
  keywords: [
    "Shivam Prajapati",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Software Engineer",
    "Web Developer",
    "Portfolio",
    "Frontend Developer",
    "Backend Developer",
    "React",
    "Next.js",
    "Tailwind CSS",
    "MongoDB",
    "Express.js",
    "API Development",
    "Responsive Design",
    "Modern Web Development",
  ],
  authors: [{ name: "Shivam Prajapati" }],
  creator: "Shivam Prajapati",
  publisher: "Shivam Prajapati",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.theshivam.tech/",
    siteName: "Shivam Prajapati Portfolio",
    title: "Shivam Prajapati - Full Stack Developer & Software Engineer",
    description:
      "Experienced Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. View my portfolio, projects, and achievements in software development.",
    images: [
      {
        url: "/samurai-dark.webp",
        width: 1200,
        height: 630,
        alt: "Shivam Prajapati - Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivam Prajapati - Full Stack Developer & Software Engineer",
    description:
      "Experienced Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. View my portfolio, projects, and achievements.",
    images: ["/samurai-dark.webp"],
    creator: "@shivam_prajapati",
  },
  verification: {
    google: "your-google-site-verification-code",
  },
  alternates: {
    canonical: "https://x.com/Shivamp69_",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
