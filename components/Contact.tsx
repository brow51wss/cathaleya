"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const form = e.currentTarget;
    const data = {
      name:       (form.elements.namedItem("name")       as HTMLInputElement).value,
      email:      (form.elements.namedItem("email")      as HTMLInputElement).value,
      event_type: (form.elements.namedItem("event_type") as HTMLSelectElement).value,
      quantity:   (form.elements.namedItem("quantity")   as HTMLInputElement).value,
      message:    (form.elements.namedItem("message")    as HTMLTextAreaElement).value,
      _hp:        (form.elements.namedItem("_hp")        as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-[#FFF8F2] py-[120px]" id="contact">
      <div className="max-w-[1280px] mx-auto px-10">
        <div className="bg-[#1F1F1F] text-[#FFF8F2] grid grid-cols-[1.1fr_1fr] overflow-hidden max-[1100px]:grid-cols-1">
          {/* Form side */}
          <div className="p-[70px_64px] max-[720px]:p-[46px_28px]">
            <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#D8B26E] mb-[18px]">
              Let&apos;s Create Something Together
            </div>
            <h2 className="font-[family-name:var(--font-bebas)] font-medium text-[48px] leading-[1.05] mb-5 text-[#FFF8F2] max-[720px]:text-[36px]">
              Tell us about your <em className="font-[family-name:var(--font-dancing)] not-italic text-[#D8B26E]">occasion.</em>
            </h2>
            <p className="text-[rgba(255,248,242,0.72)] text-[15px] leading-[1.7] mb-6 max-w-[440px]">
              Share a few details and we&apos;ll send you ideas, mockups, and a quote within one business day. No pressure — just thoughtful suggestions tailored to your event.
            </p>

            {submitted ? (
              <div className="font-[family-name:var(--font-dancing)] text-[22px] text-[#D8B26E] leading-[1.5]">
                Thank you! We&apos;ll be in touch within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-[14px] max-[720px]:grid-cols-1">

                {/* Honeypot — hidden from real users, bots fill it automatically */}
                <input
                  type="text"
                  name="_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ display: "none" }}
                />

                <div>
                  <label className="block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase text-[rgba(255,248,242,0.6)] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={100}
                    placeholder="Juan Dela Cruz"
                    className="w-full bg-transparent border-0 border-b border-[rgba(255,248,242,0.25)] text-[#FFF8F2] font-[family-name:var(--font-poppins)] text-[14px] pb-2 outline-none focus:border-[#D8B26E] transition-colors placeholder:text-[rgba(255,248,242,0.3)]"
                  />
                </div>
                <div>
                  <label className="block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase text-[rgba(255,248,242,0.6)] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-0 border-b border-[rgba(255,248,242,0.25)] text-[#FFF8F2] font-[family-name:var(--font-poppins)] text-[14px] pb-2 outline-none focus:border-[#D8B26E] transition-colors placeholder:text-[rgba(255,248,242,0.3)]"
                  />
                </div>
                <div>
                  <label className="block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase text-[rgba(255,248,242,0.6)] mb-2">
                    Event Type
                  </label>
                  <select
                    name="event_type"
                    required
                    className="w-full bg-transparent border-0 border-b border-[rgba(255,248,242,0.25)] text-[#FFF8F2] font-[family-name:var(--font-poppins)] text-[14px] pb-2 outline-none focus:border-[#D8B26E] transition-colors appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='%23D8B26E' d='M0 0l5 6 5-6z'/></svg>")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 4px center",
                    }}
                  >
                    <option className="bg-[#1F1F1F]">Wedding</option>
                    <option className="bg-[#1F1F1F]">Birthday</option>
                    <option className="bg-[#1F1F1F]">Baptism</option>
                    <option className="bg-[#1F1F1F]">Corporate Event</option>
                    <option className="bg-[#1F1F1F]">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase text-[rgba(255,248,242,0.6)] mb-2">
                    Estimated Quantity
                  </label>
                  <input
                    type="text"
                    name="quantity"
                    maxLength={100}
                    placeholder="e.g. 150 pcs"
                    className="w-full bg-transparent border-0 border-b border-[rgba(255,248,242,0.25)] text-[#FFF8F2] font-[family-name:var(--font-poppins)] text-[14px] pb-2 outline-none focus:border-[#D8B26E] transition-colors placeholder:text-[rgba(255,248,242,0.3)]"
                  />
                </div>
                <div className="col-span-2 max-[720px]:col-span-1">
                  <label className="block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase text-[rgba(255,248,242,0.6)] mb-2">
                    Tell us a bit more
                  </label>
                  <textarea
                    name="message"
                    maxLength={2000}
                    placeholder="Theme, colors, target date, anything else we should know..."
                    rows={3}
                    className="w-full bg-transparent border-0 border-b border-[rgba(255,248,242,0.25)] text-[#FFF8F2] font-[family-name:var(--font-poppins)] text-[14px] pb-2 outline-none focus:border-[#D8B26E] transition-colors resize-y placeholder:text-[rgba(255,248,242,0.3)]"
                  />
                </div>
                <div className="col-span-2 max-[720px]:col-span-1 mt-[14px] flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-[10px] font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.2em] uppercase px-[22px] py-[13px] rounded-sm bg-[#C62839] text-white hover:bg-[#A41D2D] disabled:opacity-60 transition-colors border border-transparent cursor-pointer disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending…" : <>Send Inquiry <span className="font-serif text-sm translate-y-[-1px]">→</span></>}
                  </button>
                  {error && (
                    <p className="text-[rgba(255,248,242,0.6)] text-[13px]">
                      Something went wrong. Please try again or email us at hello@dumlaoandco.com.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Image side */}
          <div className="relative max-[1100px]:h-[280px]">
            <Image
              src="/images/dragon-shirt.jpg"
              alt="Custom dragon and lion dance group jersey"
              fill
              className="object-cover"
              sizes="(max-width: 1100px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1F1F1F] to-transparent w-[35%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
