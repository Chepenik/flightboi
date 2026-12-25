import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "FlightBoi",
  title: {
    default: "FlightBoi | Free 3D Flight Game in Your Browser",
    template: "%s | FlightBoi",
  },
  description:
    "Free 3D flight game that runs in your browser. Pick from 3 aircraft and 5 biomes, race time trials, or learn the basics in Sky Academy.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FlightBoi",
    description:
      "Free 3D flight game in your browser: arcade flying, cockpit systems and beginner lessons in Sky Academy.",
    url: "/",
    siteName: "FlightBoi",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FlightBoi cinematic arcade flight game with neon aircraft, grid, and aviation academy callouts",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlightBoi",
    description:
      "Cinematic arcade flying meets aviation familiarization, cockpit systems, Sky Academy lessons, and Grid Run.",
    images: [
      {
        url: "/twitter-image",
        alt: "FlightBoi browser flight game social preview with a neon light-jet over a cinematic grid",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-hidden bg-background text-foreground">{children}</body>
    </html>
  );
}
