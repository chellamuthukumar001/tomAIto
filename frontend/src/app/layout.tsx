import React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TomAItrix — Neural Farming Intelligence",
  description: "The world's most advanced AI-powered tomato disease detection and farming advisor. Powered by custom CNN and LLM intelligence.",
  keywords: "tomato disease detection, AI farming, neural network, plant disease, crop advisor",
  openGraph: {
    title: "TomAItrix — Neural Farming Intelligence",
    description: "Detect tomato diseases instantly with AI. Empowering next-generation farmers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080808] text-neutral-200 antialiased" style={{ fontFamily: "'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
