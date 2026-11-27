import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${site.name} — ${site.role}`;
const description = `${site.name} is a ${site.role} and Mathematics graduate from Universitas Gadjah Mada building modern, scalable web applications with TypeScript, Next.js, NestJS, and PostgreSQL.`;

export const metadata: Metadata = {
  title: { default: title, template: `%s · ${site.name}` },
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "Full-Stack Developer",
    "Web Developer",
    "TypeScript",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: `${site.name} Portfolio`,
    locale: "en_US",
  },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
