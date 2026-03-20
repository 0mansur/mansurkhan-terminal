import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mansurkhan | Cyber-Security Terminal",
  description: "Interactive Cyber-Security Terminal Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.variable} antialiased bg-black text-[#00ff00] font-mono selection:bg-[#003300] selection:text-[#00ff00] overflow-hidden m-0 p-0`}>
        <div className="scanlines"></div>
        <div className="static-noise"></div>
        {children}
      </body>
    </html>
  );
}
