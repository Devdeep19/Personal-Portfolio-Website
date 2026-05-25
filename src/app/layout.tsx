import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devdeep Banerjee | Full-Stack Developer & Software Engineer",
  description:
    "Portfolio of Devdeep Banerjee — MCA Final Year student at Chandigarh University. Full-Stack Developer, Software Engineer, DBA, and Data Analyst. Open to opportunities.",
  keywords: [
    "Devdeep Banerjee",
    "Full-Stack Developer",
    "Software Engineer",
    "Data Analyst",
    "DBA",
    "React Developer",
    "Node.js",
    "MySQL",
    "Chandigarh University",
    "MCA",
    "Portfolio",
  ],
  authors: [{ name: "Devdeep Banerjee" }],
  openGraph: {
    title: "Devdeep Banerjee | Full-Stack Developer",
    description: "Building scalable web apps, robust databases, and data-driven systems.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
