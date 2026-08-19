import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Slow Ferrari — Luxury Weighted Blankets Engineered in Maranello",
  description:
    "Zero to sleep in 3.2 seconds. The Slow Ferrari V12 Heavyweight is an ultra-premium weighted blanket crafted from carbon-fiber threaded silk, engineered for absolute stillness and deep rest.",
  keywords: [
    "weighted blanket",
    "luxury sleep",
    "Slow Ferrari",
    "premium blanket",
    "deep rest",
    "Maranello",
  ],
  openGraph: {
    title: "The Slow Ferrari — Zero to Sleep in 3.2 Seconds",
    description:
      "Ultra-premium weighted blankets engineered in Maranello for absolute stillness.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
