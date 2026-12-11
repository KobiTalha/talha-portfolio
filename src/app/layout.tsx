import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Space_Grotesk, Space_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import { profile } from "@/data/profile";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
});

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  preload: true,
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
  preload: false,
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

const siteUrl = "https://talha-portfolio-ivory.vercel.app";
const description =
  "Portfolio of Mohtasim Evne Helal Talha — full-stack developer and final-year CSE student at AIUB, Dhaka. NestJS, Next.js, TypeScript, PostgreSQL, Unity and machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Talha Chowdhury — Full-Stack Developer",
  description,
  keywords: ["Talha Chowdhury", "KobiTalha", "full-stack developer", "NestJS", "Next.js", "AIUB", "Dhaka"],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Talha Chowdhury — Full-Stack Developer",
    description,
    siteName: "Talha Chowdhury — Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Talha Chowdhury — Full-Stack Developer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f2e7",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: [profile.shortName, profile.alias],
  jobTitle: "Full-stack developer",
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  alumniOf: profile.university,
  url: siteUrl,
  sameAs: profile.socials.map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${hand.variable}`}
    >
      <body id="top">
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <div className="wrap">
          <Footer />
        </div>
      </body>
    </html>
  );
}
