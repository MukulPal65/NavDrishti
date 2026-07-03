import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "NabhDrishti | AI Satellite Intelligence",
  description:
    "Transform infrared satellite data into high-resolution geospatial intelligence with AI colorization, super resolution, and semantic preservation.",
  keywords: [
    "NabhDrishti",
    "satellite intelligence",
    "infrared colorization",
    "geospatial AI",
    "Landsat",
    "remote sensing"
  ],
  openGraph: {
    title: "NabhDrishti | AI Satellite Intelligence",
    description:
      "AI-powered enhancement and colorization for infrared satellite imagery.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

