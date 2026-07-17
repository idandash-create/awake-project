import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://awakeboardsegypt.com"),
  title: {
    default: "Awake Boards Egypt | Ride the Future of Water",
    template: "%s | Awake Boards Egypt",
  },
  description:
    "Official Awake electric board provider in Egypt. Explore premium boards, batteries, spare parts and local service.",
  openGraph: {
    title: "Awake Boards Egypt",
    description: "Ride the future of water across Egypt.",
    url: "https://awakeboardsegypt.com",
    siteName: "Awake Boards Egypt",
    locale: "en_EG",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
