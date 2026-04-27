import type { Metadata } from "next";
import { Bebas_Neue, Dancing_Script, Montserrat, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
      <body>{children}</body>
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "wiak1t2qbi");
        `}
      </Script>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-3EWSZBT570"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-3EWSZBT570');
        `}
      </Script>
    </html>
  );
}
