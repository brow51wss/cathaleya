"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const CONSENT_KEY = "cathaleya_cookie_consent";

export default function CookieConsent() {
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted" || stored === "declined") {
      setConsent(stored as "accepted" | "declined");
    } else {
      // Slight delay so the banner doesn't flash before the page paints
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setConsent("accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setConsent("declined");
    setVisible(false);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Analytics — only injected after explicit acceptance */}
      {consent === "accepted" && (
        <>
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
        </>
      )}

      {/* Banner */}
      <div
        role="dialog"
        aria-label="Cookie consent"
        aria-live="polite"
        className={`
          fixed bottom-6 left-1/2 -translate-x-1/2 z-[200]
          w-[calc(100vw-48px)] max-w-[520px]
          bg-[#1F1F1F] text-[#FFF8F2]
          shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]
          transition-all duration-500 ease-in-out
          ${visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}
        `}
      >
        {/* Gold accent top border */}
        <div className="h-[2px] w-full bg-[#D8B26E] opacity-80" />

        <div className="p-6">
          {/* Eyebrow */}
          <p className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.22em] uppercase text-[#D8B26E] font-semibold mb-3">
            Cookie Notice
          </p>

          {/* Heading */}
          <h2 className="font-[family-name:var(--font-bebas)] text-[22px] leading-[1.05] tracking-[0.02em] text-[#FFF8F2] mb-2">
            We use cookies to improve your experience
          </h2>

          {/* Body */}
          <p className="font-[family-name:var(--font-poppins)] text-[13px] leading-[1.7] text-[rgba(255,248,242,0.65)] mb-5">
            We use{" "}
            <span className="text-[rgba(255,248,242,0.85)]">Google Analytics</span>{" "}
            and{" "}
            <span className="text-[rgba(255,248,242,0.85)]">Microsoft Clarity</span>{" "}
            to understand how visitors use our site. These tools collect
            anonymous usage data — no personal information is linked. You can
            accept analytics cookies or continue with essential cookies only.
            Your choice is remembered for future visits.{" "}
            <Link
              href="/privacy-policy"
              className="text-[#D8B26E] hover:text-[#FFF8F2] transition-colors underline underline-offset-2"
            >
              Privacy Policy
            </Link>
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={handleAccept}
              className="
                font-[family-name:var(--font-montserrat)] font-semibold
                text-[11px] tracking-[0.2em] uppercase
                px-[20px] py-[11px] rounded-sm
                bg-[#C62839] text-white border border-transparent
                hover:bg-[#A41D2D] transition-colors
              "
            >
              Accept All
            </button>
            <button
              onClick={handleDecline}
              className="
                font-[family-name:var(--font-montserrat)] font-semibold
                text-[11px] tracking-[0.2em] uppercase
                px-[20px] py-[11px] rounded-sm
                border border-[rgba(255,248,242,0.25)] bg-transparent text-[rgba(255,248,242,0.7)]
                hover:border-[rgba(255,248,242,0.55)] hover:text-[#FFF8F2] transition-colors
              "
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
