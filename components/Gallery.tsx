"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const StarOrnament = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[14px] h-[14px]">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
  </svg>
);

type Category = "All" | "Full Sublimation" | "Organization" | "Basketball" | "Corporate" | "Apparel";

interface GalleryItem {
  src: string;
  alt: string;
  label: string;
  category: Category;
  featured?: boolean;
  span?: string;
  whiteBg?: boolean;
}

const allItems: GalleryItem[] = [
  // ── Featured (asymmetric "All" grid) ─────────────────────────────────────
  { src: "/images/dimountoda-orange.jpg", alt: "Orange Dimountoda jersey",          label: "Full Sublimation", category: "Full Sublimation", featured: true, span: "col-span-6 row-span-2" },
  { src: "/images/joggers-gold.jpg",      alt: "Custom gold pattern joggers",        label: "Apparel · Joggers",category: "Apparel",          featured: true, span: "col-span-6 row-span-2" },
  { src: "/images/infinet.jpg",           alt: "Infinet custom basketball jersey",   label: "Basketball Jersey",category: "Basketball",        featured: true, span: "col-span-7 row-span-2" },
  { src: "/images/deped-polo.jpg",        alt: "DepEd green polo",                   label: "Corporate Polo",   category: "Corporate",        featured: true, span: "col-span-5 row-span-2" },

  // ── Full Sublimation · White background · Maroon/Gold pair ───────────────
  { src: "/uploads/519001936_1243403467494337_1574624041819132793_n.jpg", alt: "Maroon gold MICC jersey front", label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },
  { src: "/uploads/518003306_1243403500827667_7937197951563130625_n.jpg", alt: "Maroon gold MICC jersey back",  label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },

  // ── Full Sublimation · White background · Orange pair ────────────────────
  { src: "/uploads/634711339_1419865469848135_3386858915580103699_n.jpg", alt: "Orange Dimountoda front", label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },
  { src: "/uploads/636527578_1419865523181463_9183416321780695425_n.jpg", alt: "Orange Dimountoda back",  label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },

  // ── Full Sublimation · White background · Green pair ─────────────────────
  { src: "/uploads/636905301_1419865273181488_1100027360100925345_n.jpg", alt: "Green Dimountoda front", label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },
  { src: "/uploads/635411830_1419865389848143_1586448404673754078_n.jpg", alt: "Green Dimountoda back",  label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },

  // ── Full Sublimation · White background · Purple pair ────────────────────
  { src: "/uploads/635498634_1419865599848122_6625569463269685018_n.jpg", alt: "Purple Dimountoda front", label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },
  { src: "/uploads/639147756_1419865656514783_5740026390943153590_n.jpg", alt: "Purple Dimountoda back",  label: "Full Sublimation", category: "Full Sublimation", whiteBg: true },

  // ── Full Sublimation · Styled background ─────────────────────────────────
  { src: "/images/dimountoda-green.jpg",    alt: "Black gold dragon jersey",        label: "Full Sublimation",  category: "Full Sublimation" },
  { src: "/uploads/606401364_1379166267251389_6653965083266662829_n.jpg", alt: "Black Nazarene gold long-sleeve", label: "Full Sublimation", category: "Full Sublimation" },

  // ── Organization ─────────────────────────────────────────────────────────
  { src: "/images/dragon-shirt.jpg",        alt: "Dragon lion dance group jersey",  label: "Group Jersey",      category: "Organization" },
  { src: "/uploads/591896299_1360180272483322_7115635189176372424_n.jpg", alt: "Blue AKRho jersey",    label: "Organization Jersey", category: "Organization" },
  { src: "/uploads/602454234_1372819181219431_6257728370131070056_n.jpg", alt: "Boss-C catering team", label: "Team Uniform",         category: "Organization" },

  // ── Basketball ────────────────────────────────────────────────────────────
  { src: "/uploads/606020642_1379166863917996_2910952474316303188_n.jpg", alt: "Navy Batang Quiapo basketball jersey", label: "Basketball Jersey", category: "Basketball" },
  { src: "/uploads/593421389_1360179322483417_1897572899030841992_n.jpg", alt: "White black pinstripe basketball set",  label: "Basketball Set",   category: "Basketball" },

  // ── Apparel ───────────────────────────────────────────────────────────────
  { src: "/uploads/615553481_1394203759080973_5950988997847889577_n.jpg", alt: "Black gold tribal joggers", label: "Apparel · Joggers", category: "Apparel" },
];

const CATEGORIES: Category[] = ["All", "Full Sublimation", "Organization", "Basketball", "Corporate", "Apparel"];

export default function Gallery() {
  const [active, setActive] = useState<Category>("All");
  const [expanded, setExpanded] = useState(false);
  const [gridVisible, setGridVisible] = useState(true);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const switchCategory = (cat: Category) => {
    if (cat === active) return;
    setGridVisible(false);
    setTimeout(() => {
      setActive(cat);
      setExpanded(false);
      setGridVisible(true);
    }, 220);
  };

  const visibleItems = lightbox
    ? (active === "All" ? allItems : filteredSortedFor(active))
    : [];

  function filteredSortedFor(cat: Category) {
    const f = allItems.filter((i) => i.category === cat);
    return [...f.filter((i) => i.whiteBg), ...f.filter((i) => !i.whiteBg)];
  }

  const currentIndex = lightbox
    ? visibleItems.findIndex((i) => i.src === lightbox.src)
    : -1;

  const navigate = useCallback((dir: 1 | -1) => {
    if (!lightbox || visibleItems.length === 0) return;
    const next = (currentIndex + dir + visibleItems.length) % visibleItems.length;
    setLightbox({ src: visibleItems[next].src, alt: visibleItems[next].alt });
  }, [lightbox, visibleItems, currentIndex]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, navigate]);

  const isFiltered = active !== "All";
  const featured = allItems.filter((i) => i.featured);
  const more = allItems.filter((i) => !i.featured);

  const filteredSorted = isFiltered ? filteredSortedFor(active) : [];

  return (
    <>
      <section className="bg-white py-[110px]" id="gallery">
        <div className="max-w-[1280px] mx-auto px-10">
          {/* Section head */}
          <div className="text-center max-w-[680px] mx-auto mb-10">
            <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#C62839] mb-[18px]">
              Selected Work
            </div>
            <div className="flex items-center justify-center gap-[14px] text-[#D8B26E]">
              <div className="h-px w-12 bg-[#D8B26E] opacity-60" />
              <StarOrnament />
              <div className="h-px w-12 bg-[#D8B26E] opacity-60" />
            </div>
            <h2 className="font-[family-name:var(--font-bebas)] text-[54px] leading-[1.08] mt-[14px] mb-5 text-[#1F1F1F] max-[720px]:text-[36px]">
              A glimpse of <em className="font-[family-name:var(--font-dancing)] not-italic text-[#C62839]">our craft</em>
            </h2>
            <p className="text-[#6B5E55] text-base leading-[1.7]">
              A small selection of recent projects — from full-sublimation jerseys to elegant corporate sets.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => switchCategory(cat)}
                className={`font-[family-name:var(--font-montserrat)] font-semibold text-[10px] tracking-[0.2em] uppercase px-5 py-[9px] rounded-sm border transition-all duration-200 cursor-pointer ${
                  active === cat
                    ? "bg-[#C62839] border-[#C62839] text-white"
                    : "bg-transparent border-[rgba(31,31,31,0.2)] text-[#6B5E55] hover:border-[#C62839] hover:text-[#C62839]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid wrapper — fades on category switch */}
          <div
            className="transition-opacity duration-200 ease-in-out"
            style={{ opacity: gridVisible ? 1 : 0 }}
          >

          {/* ── "All" mode: asymmetric featured + expandable more ── */}
          {!isFiltered && (
            <>
              <div className="grid grid-cols-12 gap-[18px] auto-rows-[170px] max-[720px]:grid-cols-6 max-[720px]:auto-rows-[140px]">
                {featured.map(({ src, alt, label, span }) => (
                  <button
                    key={src}
                    onClick={() => setLightbox({ src, alt })}
                    className={`${span} relative overflow-hidden bg-[#F5E3E0] group max-[720px]:col-span-6 max-[720px]:row-span-2 cursor-zoom-in`}
                  >
                    <Image src={src} alt={alt} fill className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.04]" sizes="(max-width: 720px) 100vw, 50vw" />
                    <span className="absolute left-[18px] bottom-4 bg-[rgba(255,248,242,0.94)] px-3 py-2 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.18em] uppercase font-semibold text-[#1F1F1F]">{label}</span>
                  </button>
                ))}
              </div>

              <div className={`grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-3 max-[720px]:grid-cols-2 overflow-hidden transition-all duration-500 ease-in-out ${expanded ? "max-h-[9999px] opacity-100 mt-[18px]" : "max-h-0 opacity-0 mt-0"}`}>
                {more.map(({ src, alt, label }) => (
                  <button
                    key={src}
                    onClick={() => setLightbox({ src, alt })}
                    className="relative aspect-square overflow-hidden bg-[#F5E3E0] group cursor-zoom-in"
                  >
                    <Image src={src} alt={alt} fill className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.04]" sizes="25vw" />
                    <span className="absolute left-[14px] bottom-3 bg-[rgba(255,248,242,0.94)] px-3 py-[6px] font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.18em] uppercase font-semibold text-[#1F1F1F]">{label}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-center mt-[50px]">
                <button
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex items-center gap-[10px] font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.2em] uppercase px-[22px] py-[13px] rounded-sm bg-transparent text-[#1F1F1F] border border-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-[#FFF8F2] transition-colors cursor-pointer"
                >
                  {expanded ? <>Show Less <span className="font-serif text-sm">↑</span></> : <>View Full Portfolio <span className="font-serif text-sm">→</span></>}
                </button>
              </div>
            </>
          )}

          {/* ── Filtered mode: sorted uniform grid ── */}
          {isFiltered && (
            <div className="grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-3 max-[720px]:grid-cols-2">
              {filteredSorted.map(({ src, alt, label }) => (
                <button
                  key={src}
                  onClick={() => setLightbox({ src, alt })}
                  className="relative aspect-square overflow-hidden bg-[#F5E3E0] group cursor-zoom-in"
                >
                  <Image src={src} alt={alt} fill className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.04]" sizes="25vw" />
                  <span className="absolute left-[14px] bottom-3 bg-[rgba(255,248,242,0.94)] px-3 py-[6px] font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.18em] uppercase font-semibold text-[#1F1F1F]">{label}</span>
                </button>
              ))}
              {filteredSorted.length === 0 && (
                <p className="col-span-4 text-center text-[#6B5E55] py-16">No items in this category yet.</p>
              )}
            </div>
          )}

          {/* end fade wrapper */}
          </div>
        </div>
      </section>

      {/* ── Lightbox overlay ── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white text-xl transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            ‹
          </button>

          {/* Image */}
          <div
            className="relative max-w-[90vw] max-h-[88vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white text-xl transition-colors cursor-pointer"
            aria-label="Next image"
          >
            ›
          </button>

          {/* Close */}
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white text-lg transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            ✕
          </button>

          {/* Counter */}
          {currentIndex >= 0 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.15em] uppercase text-white/60">
              {currentIndex + 1} / {visibleItems.length}
            </div>
          )}
        </div>
      )}
    </>
  );
}
