import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConditionalFooter from "./components/conditionalFooter";
import { Analytics } from '@vercel/analytics/react';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  // ❗ CHANGE THIS: Replace with your project title (e.g., "My Project Name")
  title: "Template",
  // ❗ CHANGE THIS: Replace with your project description
  description: "A modern Next.js template for web applications",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en"> {/* ❗ OPTIONAL: Change language code if needed (e.g., "sv" for Swedish) */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
          {children}
          <ConditionalFooter />
          <Analytics />
      </body>
    </html>
  );
}
