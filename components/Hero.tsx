import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#FFF8F2] py-[70px] pb-[90px] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-10 grid grid-cols-[1.05fr_1fr] gap-[70px] items-center max-[1100px]:grid-cols-1 max-[1100px]:gap-10">
        {/* Copy */}
        <div>
          <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#C62839] mb-[22px]">
            Personalized Souvenirs · Est. 2021
          </div>
          <h1 className="font-[family-name:var(--font-bebas)] font-medium text-[74px] leading-[1.02] tracking-[-0.015em] mb-[26px] text-[#1F1F1F] max-[1100px]:text-[56px] max-[720px]:text-[42px]">
            Timeless <em className="font-[family-name:var(--font-dancing)] not-italic text-[#C62839]">keepsakes,</em>
            <br />made for your most
            <br />meaningful moments.
          </h1>
          <p className="text-[17px] text-[#6B5E55] max-w-[520px] mb-[38px] leading-[1.7]">
            From weddings and baptisms to corporate events and milestone celebrations — we craft custom souvenirs that feel personal, look elegant, and leave a lasting impression on every guest.
          </p>
          <div className="flex gap-[14px] flex-wrap mb-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-[10px] font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.2em] uppercase px-[22px] py-[13px] rounded-sm bg-[#C62839] text-white hover:bg-[#A41D2D] transition-colors border border-transparent"
            >
              Inquire Now <span className="font-serif text-sm translate-y-[-1px]">→</span>
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-[10px] font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.2em] uppercase px-[22px] py-[13px] rounded-sm bg-transparent text-[#1F1F1F] border border-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-[#FFF8F2] transition-colors"
            >
              View Our Work
            </a>
          </div>
          <div className="flex gap-[42px] border-t border-[rgba(31,31,31,0.12)] pt-[26px] max-w-[520px]">
            {[
              { num: "2021", lbl: "Established" },
              { num: "800+", lbl: "Happy Clients", gold: true },
              { num: "5.0★", lbl: "Client Rating", gold: true },
            ].map(({ num, lbl, gold }) => (
              <div key={lbl}>
                <div className="font-[family-name:var(--font-bebas)] text-[38px] text-[#C62839] leading-none font-medium">
                  {gold ? (
                    <>
                      {num.replace("+", "").replace("★", "")}
                      <span className="text-[#D8B26E]">{num.includes("+") ? "+" : "★"}</span>
                    </>
                  ) : num}
                </div>
                <div className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.2em] uppercase text-[#1F1F1F] mt-2 opacity-75">
                  {lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Art */}
        <div className="relative h-[620px] flex items-center justify-center max-[1100px]:h-[480px]">
          <div className="absolute inset-y-[30px] inset-x-0 bg-[radial-gradient(ellipse_at_center,#F5E3E0_0%,transparent_65%)] z-0" />
          <div className="absolute left-1/2 top-1/2 w-[420px] h-[420px] rounded-full border border-[#D8B26E] opacity-35 -translate-x-1/2 -translate-y-1/2" />

          <Image
            src="/images/green.webp"
            alt="Custom green sublimated jersey"
            width={400}
            height={400}
            className="absolute z-[1] h-[62%] w-auto left-0 top-1/2 -translate-y-[46%] -rotate-[8deg] opacity-85 object-contain drop-shadow-[0_30px_40px_rgba(31,31,31,0.25)]"
          />
          <Image
            src="/images/orange.webp"
            alt="Custom orange sublimated jersey"
            width={400}
            height={400}
            className="absolute z-[1] h-[62%] w-auto right-0 top-1/2 -translate-y-[46%] rotate-[8deg] opacity-85 object-contain drop-shadow-[0_30px_40px_rgba(31,31,31,0.25)]"
          />
          <Image
            src="/images/hero-shirt-cutout.png"
            alt="Custom front-facing maroon and gold sublimated polo shirt"
            width={500}
            height={500}
            className="absolute z-[3] h-[88%] w-auto left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_30px_40px_rgba(31,31,31,0.25)]"
          />

          {/* Tag card */}
          <div className="absolute bottom-10 right-0 z-[3] bg-[#FFF8F2] p-[18px_22px] border border-[rgba(31,31,31,0.12)] max-w-[230px] shadow-[0_18px_40px_-24px_rgba(31,31,31,0.25)]">
            <div className="flex items-center gap-[14px] text-[#D8B26E] font-[family-name:var(--font-bebas)]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[14px] h-[14px]">
                <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
              </svg>
              <div className="h-px w-8 bg-[#D8B26E] opacity-60" />
            </div>
            <div className="font-[family-name:var(--font-dancing)] text-[22px] text-[#1F1F1F] mt-[10px] leading-[1.2]">
              Made with care,<br />given with love.
            </div>
            <div className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.25em] uppercase text-[#C62839] mt-2">
              Personalized · Thoughtful · Timeless
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
