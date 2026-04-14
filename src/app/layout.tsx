import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Sean Pesis | Full-Stack Engineer",
  description:
    "Full-Stack Engineer with a B.Sc. in Computer Science. Building performant, scalable systems and clean, maintainable codebases. Specialized in React, Next.js, Node.js, Python, and cloud infrastructure.",
  keywords: [
    "Sean Pesis",
    "Full-Stack Engineer",
    "Software Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Sean Pesis", url: "https://github.com/Seanpesis" }],
  creator: "Sean Pesis",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Sean Pesis | Full-Stack Engineer",
    description:
      "Full-Stack Engineer with a B.Sc. in Computer Science specializing in scalable systems and modern web development.",
    siteName: "Sean Pesis Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sean Pesis | Full-Stack Engineer",
    description: "Full-Stack Engineer building performant, scalable systems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#04040f] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
