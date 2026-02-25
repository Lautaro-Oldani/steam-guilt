import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Steam Guilt",
  description: "Discover games you already own but never played",
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} antialiased bg-[#0a0a0f] text-white`}
      >
        <div className="fixed inset-0 bg-gradient-to-br from-[#0f0f1a] via-[#1a1a2e] to-[#0a0a0f] -z-10" />
        <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-[0.03] -z-10" />
        <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#66c0f4]/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }} />
        <main className="relative min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
