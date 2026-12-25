import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nitin Gupta | Data Analyst & AI Engineer",
  description:
    "Portfolio of Nitin Gupta — Data Analyst and AI Engineer building data-driven products, AI applications, and machine learning solutions.",
  keywords: [
    "Nitin Gupta",
    "Data Analyst",
    "AI Engineer",
    "Python",
    "SQL",
    "Machine Learning",
    "Generative AI",
    "Portfolio",
  ],
  authors: [{ name: "Nitin Gupta" }],
  openGraph: {
    title: "Nitin Gupta | Data Analyst & AI Engineer",
    description:
      "Explore my projects in data analytics, machine learning, and AI engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
