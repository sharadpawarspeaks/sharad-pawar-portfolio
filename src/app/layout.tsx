import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Hanken_Grotesk,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--f-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--f-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--f-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--f-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sharad Pawar — Aspiring AI Engineer | B.Tech AI & ML",
  description:
    "Personal portfolio of Sharad Pawar, Aspiring AI Engineer (B.Tech Artificial Intelligence & Machine Learning). Exploring Machine Learning, Generative AI, Computer Vision, Data Science, and full-stack AI systems.",
  keywords: [
    "Sharad Pawar",
    "Aspiring AI Engineer",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Computer Vision",
    "Data Science",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Sharad Pawar", url: "https://github.com/sharadpawarspeaks" }],
  openGraph: {
    title: "Sharad Pawar — Aspiring AI Engineer",
    description:
      "Exploring the intelligence behind technology, building AI-powered solutions, and transforming innovative ideas into meaningful real-world applications.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${hanken.variable} ${ibmPlexMono.variable} h-full dark`}
    >
      <body className="min-h-full bg-[#05070f] text-[#efe6d6] antialiased">
        {children}
      </body>
    </html>
  );
}
