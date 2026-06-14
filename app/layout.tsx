import type { Metadata } from "next";
import { Geist, Noto_Serif_SC } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif_SC({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["200", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "QuantEye - Zen Dashboard",
  description: "New Chinese Minimalist Dashboard for QuantEye",
};

import { ZenProvider } from "@/context/ZenContext";
import { GlobalDock } from "@/components/GlobalDock";
import { GlobalZenScene } from "@/components/GlobalZenScene";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${notoSerif.variable} antialiased bg-ink text-paper`}
      >
        <ZenProvider>
          <GlobalZenScene />
          <main className="relative z-10">
            {children}
          </main>
          <GlobalDock />
        </ZenProvider>
      </body>
    </html>
  );
}
