import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GrantHunter — AI-Powered Grant Discovery for Africa",
  description:
    "AI agent that scans 500+ funders, scores your fit, and drafts your grant application in minutes. Built for African startups and NGOs.",
  keywords: ["grants", "Africa", "AI", "funding", "startups", "NGOs"],
  openGraph: {
    title: "GrantHunter — Find Funding Before Your Competitors Do",
    description:
      "AI agent that scans 500+ funders, scores your fit, and drafts your grant application in minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
