import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Header } from "@/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Voyago - AI Travel Planner",
    template: "%s | Voyago",
  },
  description: "Plan your dream adventure with AI-powered itineraries. Personalized travel planning made simple.",
  keywords: ["travel planner", "AI itinerary", "trip planning", "travel app", "vacation planner"],
  openGraph: {
    title: "Voyago - AI Travel Planner",
    description: "Plan your dream adventure with AI-powered itineraries.",
    type: "website",
    locale: "en_US",
    siteName: "Voyago",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyago - AI Travel Planner",
    description: "Plan your dream adventure with AI-powered itineraries.",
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <Header />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
