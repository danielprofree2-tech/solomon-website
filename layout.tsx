import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NetlifyFormDetector from "@/components/NetlifyFormDetector";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Solomon | Professional Book Marketer",
    template: "%s | Solomon — Professional Book Marketer",
  },
  description:
    "Strategic book marketing solutions designed to help authors increase visibility, connect with the right readers and build lasting author brands. Every Book Has a Story. Let's Help the World Discover Yours.",
  keywords: [
    "book marketing",
    "author marketing",
    "book promotion",
    "SEO for authors",
    "book launch",
    "professional book marketer",
    "author branding",
    "book publicity",
  ],
  authors: [{ name: "Solomon" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Solomon — Professional Book Marketer",
    title: "Solomon | Professional Book Marketer",
    description:
      "Every Book Has a Story. Let's Help the World Discover Yours. Strategic book marketing for authors and publishers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solomon | Professional Book Marketer",
    description:
      "Strategic book marketing solutions to help authors reach the right readers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-midnight antialiased">
        {/* Hidden form for Netlify Forms detection at build time */}
        <NetlifyFormDetector />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
