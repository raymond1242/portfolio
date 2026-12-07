import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { baseOpenGraph, defaultTitle, site } from "@/content/site";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { ...baseOpenGraph, title: defaultTitle, description: site.description, url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: page changes land at once instead of smooth-scrolling
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.className} min-h-screen`}>
        {children}
        <Footer />
        <SmoothScroll />
        <SpeedInsights />
      </body>
    </html>
  );
}
