import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Spotlight from "@/components/ui/Spotlight";
import MotionProvider from "@/components/ui/MotionProvider";
import CommandPalette from "@/components/ui/CommandPalette";
import { Toaster } from "@/components/ui/Toast";

// Primary voice: Clean geometric modern sans with tight negative tracking (matches Poulo / TikTok Sans)
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Code & metadata monospace (matches IBM Plex Mono in Poulo spec)
const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

// Editorial serif accent (David Whyte editorial touch)
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Esarapu Varun — AI & Systems Engineer",
  description: "Portfolio of Esarapu Varun. Production agentic retrieval pipelines (LangGraph), distributed PySpark architectures, and low-latency API systems.",
  keywords: ["AI Engineer", "Machine Learning", "LangGraph", "PySpark", "Backend Developer", "Python", "FastAPI", "Portfolio"],
  authors: [{ name: "Esarapu Varun" }],
  icons: {
    icon: [
      { url: "/favicon-light3.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico?v=2", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${ibmMono.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-[#FAFAFA] text-[#000000] selection:bg-[#ADFA1D] selection:text-[#000000]">
        <MotionProvider>
          <SmoothScroll>
            <Spotlight />
            <Navbar />
            <main className="relative z-10">{children}</main>
            <Footer />
            <Chatbot />
            <CommandPalette />
            <Toaster />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
