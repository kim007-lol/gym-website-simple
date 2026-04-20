import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/layout/top-nav";
import { BottomNav } from "@/components/layout/bottom-nav";
import { WhatsAppCTA } from "@/components/layout/whatsapp-cta";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "New Icon Gym | Your Ultimate Fitness Club",
  description: "Ekosistem kebugaran digital New Icon Gym. Join our classes in Bronx, NY or Surabaya, ID.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}>
      <body className="flex min-h-screen flex-col bg-background text-foreground pb-16 md:pb-0">
        <TopNav />
        <main className="flex-1 relative">{children}</main>
        <BottomNav />
        <WhatsAppCTA />
      </body>
    </html>
  );
}
