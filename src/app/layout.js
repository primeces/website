import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Primeces — Strategic Business Consultancy",
  description:
    "Primeces delivers world-class strategy, technology, and operations consulting to help ambitious businesses scale smarter and faster.",
  keywords: "business consulting, strategy, technology consulting, operations, Primeces",
  openGraph: {
    title: "Primeces — Strategic Business Consultancy",
    description: "Scale smarter with Primeces — your trusted partner in strategy, technology & operations.",
    url: "https://primeces.com",
    siteName: "Primeces",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
