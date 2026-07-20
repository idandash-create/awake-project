import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const displayFont = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const technicalFont = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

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
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${technicalFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
