import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#EAE5DC",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rishi Kumar — Software Development Engineer",
  description:
    "Software Development Engineer specializing in scalable backend systems, database modeling, and algorithmic problem solving in C++.",
  keywords: [
    "Rishi Kumar",
    "Software Development Engineer",
    "SDE",
    "Software Engineer",
    "C++ Developer",
    "Backend Developer",
    "Full-Stack",
    "Lovely Professional University",
    "Elvora",
  ],
  authors: [{ name: "Rishi Kumar", url: "https://github.com/rishii555" }],
  creator: "Rishi Kumar",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Rishi Kumar — Software Development Engineer",
    description:
      "Software Development Engineer portfolio featuring multi-tenant SaaS architecture, C++ problem solving, and full-stack systems.",
    siteName: "Rishi Kumar",
    images: [
      {
        url: "/images/elvora-dash.webp",
        width: 1200,
        height: 630,
        alt: "Rishi Kumar — Software Development Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishi Kumar — Software Development Engineer",
    description:
      "Software Development Engineer portfolio featuring multi-tenant SaaS architecture, C++ problem solving, and full-stack systems.",
    images: ["/images/elvora-dash.webp"],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans bg-[#EAE5DC] text-[#252722] antialiased selection:bg-[#8E563B] selection:text-[#F5F1EA]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
