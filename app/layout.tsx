import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import ClientProviders from "@/components/ClientProviders";
import StickyLogo from "@/components/StickyLogo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OUENO — Creative Digital Performance",
  description:
    "Immersive cyber-rave studio where motion art, AI, sound design, web vibe coding and Web3 converge into living digital rituals.",
  keywords: [
    "oueno",
    "creative studio",
    "motion art",
    "AI digital art",
    "sound design",
    "web3",
    "cyber rave",
    "future rave",
  ],
  openGraph: {
    title: "OUENO — Enter the Vibe",
    description:
      "Motion Art × Magic Flow × AI Vibe — a premium creative digital performance studio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg-primary text-text-primary">
        <StickyLogo />
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}