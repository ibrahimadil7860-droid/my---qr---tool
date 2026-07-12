import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Ibrahim QR Studio | Premium QR Code Generator",
  description:
    "Create professional QR codes instantly with Ibrahim QR Studio. Customize colors, export high quality QR codes and build your digital identity.",
  keywords: [
    "QR Code Generator",
    "Custom QR Code",
    "Dynamic QR",
    "Ibrahim QR Studio",
  ],
  openGraph: {
    title: "Ibrahim QR Studio",
    description:
      "Premium QR Code Generator with customization and high quality exports.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}