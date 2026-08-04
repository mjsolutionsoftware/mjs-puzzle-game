import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

import { ScaleWrapper } from "@/components/layout/ScaleWrapper";
import Image from "next/image";

export const metadata: Metadata = {
  title: "MJS Puzzle Game",
  description: "A jigsaw puzzle game with leaderboard.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="w-screen h-screen font-plus-jakarta antialiased overflow-hidden text-white relative">
        <Image
          src="/common/background.webp"
          alt="Background"
          fill
          priority
          className="object-cover z-0 scale-105 pointer-events-none"
        />
        <ScaleWrapper>
          {children}
        </ScaleWrapper>
      </body>
    </html>
  );
}
