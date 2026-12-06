import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Raymond | Software Engineer",
  description: "Software Engineer with 5+ years in backend development, cloud-native solutions, and data engineering: Python, AWS, Snowflake, and AI agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: Next drops `scroll-behavior: smooth` while it changes pages (/ ↔ /blog), so a page change
    // lands at once instead of gliding down the new page. In-page anchors stay smooth.
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.className} min-h-screen`}>
        {children}
        <Footer />
        <SmoothScroll />
        {/* Vercel Speed Insights: real-user Core Web Vitals, sent only from the Vercel deployment */}
        <SpeedInsights />
      </body>
    </html>
  );
}
