import type { Metadata } from "next";
import localFont from "next/font/local";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Regular.woff2",
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const dancingScript = localFont({
  src: "./fonts/DancingScript-Regular.woff2",
  weight: "400 700",
  variable: "--font-dancing",
  display: "swap",
});

const montserrat = localFont({
  src: "./fonts/Montserrat-Latin.woff2",
  weight: "500 700",
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cathaleyasouvenir.com"),
  title: "Cathaleya Souvenir — Personalized Souvenirs & Keepsakes, Made with Heart",
  description:
    "From weddings and baptisms to corporate events and milestone celebrations — we craft custom souvenirs that feel personal, look elegant, and leave a lasting impression on every guest.",
  openGraph: {
    title: "Cathaleya Souvenir — Personalized Souvenirs & Keepsakes, Made with Heart",
    description:
      "From weddings and baptisms to corporate events and milestone celebrations — we craft custom souvenirs that feel personal, look elegant, and leave a lasting impression on every guest.",
    url: "https://www.cathaleyasouvenir.com",
    siteName: "Cathaleya Souvenir",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cathaleya Souvenir — Timeless keepsakes, made for your most meaningful moments.",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cathaleya Souvenir — Personalized Souvenirs & Keepsakes, Made with Heart",
    description:
      "From weddings and baptisms to corporate events and milestone celebrations — we craft custom souvenirs that feel personal, look elegant, and leave a lasting impression on every guest.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dancingScript.variable} ${montserrat.variable} ${poppins.variable}`}
    >
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
