"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/",             label: "Home",        section: "top"          },
  { href: "/#occasions",   label: "Occasions",   section: "occasions"    },
  { href: "/#gallery",     label: "Gallery",     section: "gallery"      },
  { href: "/#about",       label: "About",       section: "about"        },
  { href: "/#process",     label: "Process",     section: "process"      },
  { href: "/#testimonials",label: "Reviews",     section: "testimonials" },
  { href: "/#contact",     label: "Contact",     section: "contact"      },
];

export default function Nav() {
  const [scrolled,   setScrolled]   = useState(false);
  const [active,     setActive]     = useState("top");
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [isDesktop,  setIsDesktop]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1152);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .filter((l) => l.section !== "top")
      .map((l) => document.getElementById(l.section))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close drawer on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const linkClass = (section: string) =>
    [
      "relative py-[6px] transition-colors duration-200",
      active === section
        ? "text-[#C62839] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#C62839] after:rounded-full"
        : "hover:text-[#C62839]",
    ].join(" ");

  const mobileLinkClass = (section: string) =>
    [
      "block w-full text-left py-4 border-b border-[rgba(31,31,31,0.07)] font-[family-name:var(--font-montserrat)] font-semibold text-[13px] tracking-[0.2em] uppercase transition-colors duration-200",
      active === section ? "text-[#C62839]" : "text-[#1F1F1F] hover:text-[#C62839]",
    ].join(" ");

  return (
    <>
      <header className="bg-[#FFF8F2] border-b border-[rgba(31,31,31,0.07)] sticky top-0 z-30 backdrop-blur-sm">
        <div
          className={`max-w-[1280px] mx-auto px-10 grid grid-cols-[auto_1fr] min-[1152px]:grid-cols-[1fr_auto_1fr] gap-x-4 min-[1152px]:gap-x-10 items-center transition-[padding] duration-300 ease-in-out ${
            scrolled ? "py-0" : "py-[22px]"
          }`}
        >
          {/* Left nav — hidden below 1152px */}
          <nav className="hidden min-[1152px]:flex justify-end">
            <ul className="flex gap-[34px] list-none m-0 p-0 font-[family-name:var(--font-montserrat)] font-medium text-[12px] tracking-[0.18em] uppercase text-[#1F1F1F]">
              {navLinks.slice(0, 4).map(({ href, label, section }) => (
                <li key={section}>
                  <a href={href} className={linkClass(section)}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Burger button — visible below 1152px, sits in left column */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="min-[1152px]:hidden flex items-center justify-start w-10 h-10 text-[#1F1F1F] cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="flex flex-col gap-[5px] w-[22px]">
              <span className={`block h-[2px] bg-current rounded-full transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block h-[2px] bg-current rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-[2px] bg-current rounded-full transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </span>
          </button>

          {/* Logo — left on mobile, centered on 1152px+ */}
          <a
            href="/"
            className="flex justify-start min-[1152px]:justify-center py-2"
            style={{ marginTop: "-5px", marginBottom: isDesktop ? (scrolled ? "-3px" : "-100px") : "0", transition: "margin-bottom 0.3s ease-in-out" }}
            aria-label="Camellia Souvenir"
          >
            <Image
              src="/images/camellia.webp"
              alt="Camellia Souvenir Shop"
              width={240}
              height={120}
              priority
              className={[
                "rounded-[8px] object-contain transition-all duration-300 ease-in-out",
                scrolled
                  ? "w-[112px] h-[56px] min-[1152px]:w-[144px] min-[1152px]:h-[72px]"
                  : "w-[144px] h-[72px] min-[1152px]:w-[220px] min-[1152px]:h-[110px]",
              ].join(" ")}
            />
          </a>

          {/* Right nav — hidden below 1152px */}
          <nav className="hidden min-[1152px]:flex justify-start">
            <ul className="flex gap-[34px] items-center list-none m-0 p-0 font-[family-name:var(--font-montserrat)] font-medium text-[12px] tracking-[0.18em] uppercase text-[#1F1F1F]">
              {navLinks.slice(4, 7).map(({ href, label, section }) => (
                <li key={section}>
                  <a href={href} className={linkClass(section)}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Inquire Now — fixed, never affects nav layout */}
        <a
          href="/#contact"
          className={`fixed right-0 z-50 inline-flex items-center gap-[10px] font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.2em] uppercase px-[22px] py-[13px] bg-[#C62839] text-white hover:bg-[#A41D2D] transition-all duration-300 cursor-pointer ${
            scrolled ? "top-[14px]" : isDesktop ? "top-[8px]" : "top-[40px]"
          }`}
        >
          Inquire Now <span className="font-serif text-sm translate-y-[-1px]">→</span>
        </a>
      </header>

      {/* ── Mobile drawer ── */}
      {/* Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 min-[1152px]:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-in panel */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-[300px] bg-[#FFF8F2] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out min-[1152px]:hidden ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(31,31,31,0.07)]">
          <Image
            src="/images/camellia.webp"
            alt="Camellia Souvenir Shop"
            width={104}
            height={52}
            className="rounded-[8px] object-contain"
          />
          <button
            onClick={() => setMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center text-[#1F1F1F] hover:text-[#C62839] transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-6 pt-2">
          <ul className="list-none m-0 p-0">
            {navLinks.map(({ href, label, section }) => (
              <li key={section}>
                <a
                  href={href}
                  className={mobileLinkClass(section)}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA at bottom */}
        <div className="px-6 py-6 border-t border-[rgba(31,31,31,0.07)]">
          <a
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-[10px] font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.2em] uppercase px-[22px] py-[14px] bg-[#C62839] text-white hover:bg-[#A41D2D] transition-colors cursor-pointer"
          >
            Inquire Now <span className="font-serif text-sm translate-y-[-1px]">→</span>
          </a>
        </div>
      </div>
    </>
  );
}
