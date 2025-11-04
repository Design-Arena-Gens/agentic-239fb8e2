import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Influencer - Daily Content Generator",
  description: "Automated Instagram AI influencer with daily posts and videos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-purple-50 to-pink-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
