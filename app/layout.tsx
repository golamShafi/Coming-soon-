import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Bepario | Wholesale Inventory & F-Commerce Platform Bangladesh",
  description:
    "The ultimate omnichannel operating system for Bangladesh. Manage B2B wholesale inventory, launch a retail storefront, and automate Facebook sales with bKash integration.",
  keywords: [
    "inventory management software Bangladesh",
    "F-commerce platform BD",
    "wholesale POS software",
    "create online shop link",
    "Facebook shop inventory",
    "omnichannel eCommerce Dhaka",
    "Bepario",
  ],
  authors: [{ name: "Bepario Team" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bepario.com",
    siteName: "Bepario",
    title: "Bepario | Wholesale Inventory & F-Commerce Platform Bangladesh",
    description:
      "The ultimate omnichannel operating system for Bangladesh. Manage B2B wholesale inventory, launch a retail storefront, and automate Facebook sales with bKash integration.",
    images: [
      {
        url: "https://bepario.com/og-image.png", // Assuming this will be created
        width: 1200,
        height: 630,
        alt: "Bepario - Omnichannel Commerce Operating System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bepario | The Ultimate Omnichannel Commerce Platform",
    description:
      "Manage wholesale inventory, launch a premium retail storefront, and sync your sales across all channels.",
    images: ["https://bepario.com/og-image.png"],
    creator: "@bepario",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 antialiased selection:bg-teal-500/30`}>
        {children}
      </body>
    </html>
  );
}
