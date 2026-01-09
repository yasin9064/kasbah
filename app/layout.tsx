import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kasbah - Premium Casual Dining | Simalbari, Bihar",
  description:
    "Experience exceptional dining at Kasbah. Known for our great coffee, exquisite desserts, and premium tea selection. Perfect for solo dining, families, and groups. Located in Simalbari, Bihar. Open daily until 11 PM.",
  keywords:
    "Kasbah restaurant, Simalbari dining, Bihar restaurants, casual dining, great coffee, premium desserts, cocktails, small plates, solo dining",
  openGraph: {
    title: "Kasbah - Premium Casual Dining",
    description:
      "Great coffee, exquisite desserts, and a welcoming atmosphere for everyone.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#215E61" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
