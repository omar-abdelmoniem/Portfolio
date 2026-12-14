import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: "Omar Abd-Almoniem Amin Mahdy | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Developer specializing in Next.js, React, Node.js, Express, MongoDB, and PostgreSQL. Explore production projects, experience at CORC, and technical toolkit.",
  keywords: [
    "Omar Abd-Almoniem",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js",
    "Software Engineer Egypt",
  ],
  openGraph: {
    title: "Omar Abd-Almoniem Amin Mahdy | Full-Stack Software Engineer",
    description:
      "Engineering scalable web systems & refined digital products with Next.js, React, Node.js, and modern databases.",
    type: "website",
    locale: "en_US",
    siteName: "OMAR. Portfolio",
    images: [
      {
        url: "/omar.jpg.png",
        width: 800,
        height: 1000,
        alt: "Omar Abd-Almoniem Amin Mahdy — Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Abd-Almoniem Amin Mahdy | Full-Stack Software Engineer",
    description:
      "Engineering scalable web systems & refined digital products with Next.js, React, Node.js, and modern databases.",
    images: ["/omar.jpg.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/omar.ico.png" type="image/png" />
      </head>
      <body
        className={`${syne.variable} ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-[#09090B] text-[#FAFAFA] font-sans selection:bg-blue-500/30 selection:text-blue-200`}
      >
        {children}
      </body>
    </html>
  );
}
