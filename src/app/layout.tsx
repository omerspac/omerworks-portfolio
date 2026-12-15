import type { Metadata } from "next";
import { Chakra_Petch, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/src/components/layout/SiteNav";
import { SiteFooter } from "@/src/components/layout/SiteFooter";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import { siteConfig } from "@/src/data/site";

const chakraPetch = Chakra_Petch({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://omerspac.github.io/omerworks-portfolio";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const withBasePath = (path: string) => {
  if (!path) return path;
  if (/^https?:\/\//.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.name,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: withBasePath(siteConfig.logo.src),
    shortcut: withBasePath(siteConfig.logo.src),
    apple: withBasePath(siteConfig.logo.src),
  },
  category: "portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${chakraPetch.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        {/* Skip link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <ScrollReveal />
        <SiteNav />
        <div className="min-h-screen pt-[73px]">
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
