import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YUG PAISA KAHILE DINXAS? 💸",
  description:
    "Just a friendly reminder that December 20 isn't getting any further away. Three names. One deadline. Rs. 52,000.",
};

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#F8F7F4] text-[#171717] antialiased selection:bg-[#C6FF62] selection:text-[#171717]">
        {children}
      </body>
    </html>
  );
}
