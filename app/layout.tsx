import type { Metadata } from "next";

import localFont from "next/font/local";
import "./globals.css";
import ThemeProvider from "@/context/theme";
import Navbar from "@/components/navigation/navbar";

const inter = localFont({
  src: "./fonts/Inter-Vf.ttf",
  variable: "--font-inter",
  weight: "100 200 300 400 500 600 700 800 900",
});

const spaceGrotesk = localFont({
  src: "./fonts/Space-grotesk.ttf",
  variable: "--font-space-grotesk",
  weight: " 300 400 500 600 700 800 ",
});



export const metadata: Metadata = {
  title: "Quora App",
  description: "A Quora clone app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} ${spaceGrotesk.variable} antialiased`}
      >
        <ThemeProvider defaultTheme="system" enableSystem disableTransitionOnChange attribute="class">
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
