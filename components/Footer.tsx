import Image from "next/image";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";

const StarOrnament = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[14px] h-[14px]">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-[rgba(255,248,242,0.7)] pt-20 pb-[30px] text-[13px]">
      <div className="max-w-[1280px] mx-auto px-10">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[60px] mb-[60px] max-[1100px]:grid-cols-2 max-[1100px]:gap-10 max-[720px]:grid-cols-1">
          {/* Brand */}
          <div>
            <div className="mb-[18px]">
              <Image
                src="/images/logo.png"
                alt="Cathaleya Souvenir Shop"
                width={72}
                height={72}
                className="rounded-[8px]"
              />
            </div>
            <p className="leading-[1.7] max-w-[320px]">
              Personalized souvenirs and keepsakes for life&apos;s most meaningful moments — crafted in Manila with care, given with love.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h5 className="font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.22em] uppercase text-[#FFF8F2] mb-[22px] font-semibold">
              Explore
            </h5>
            <ul className="flex flex-col gap-[11px] list-none m-0 p-0">
              {["/#occasions", "/#gallery", "/#about", "/#testimonials", "/#contact"].map((href) => (
                <li key={href}>
                  <a href={href} className="hover:text-[#D8B26E] transition-colors capitalize">
                    {href.replace("/#", "")}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h5 className="font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.22em] uppercase text-[#FFF8F2] mb-[22px] font-semibold">
              Visit
            </h5>
            <ul className="flex flex-col gap-[11px] list-none m-0 p-0">
              <li>Brgy. 310, 985 Quezon Blvd.<br />Sta. Cruz, Manila</li>
              <li>Almar Book Store &amp; General Merch.<br />1819 Recto Ave., Sampaloc, Manila</li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h5 className="font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.22em] uppercase text-[#FFF8F2] mb-[22px] font-semibold">
              Get in Touch
            </h5>
            <ul className="flex flex-col gap-[11px] list-none m-0 p-0">
              <li>
                <TrackedLink
                  href="tel:+639166973667"
                  eventName="phone_click"
                  eventParams={{ phone_number: "+639166973667", click_source: "footer" }}
                  className="hover:text-[#D8B26E] transition-colors"
                >0916&nbsp;697&nbsp;3667</TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="tel:+639503416819"
                  eventName="phone_click"
                  eventParams={{ phone_number: "+639503416819", click_source: "footer" }}
                  className="hover:text-[#D8B26E] transition-colors"
                >0950&nbsp;341&nbsp;6819</TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="mailto:hello@cathaleyasouvenir.com"
                  eventName="email_click"
                  eventParams={{ click_source: "footer" }}
                  className="hover:text-[#D8B26E] transition-colors"
                >hello@cathaleyasouvenir.com</TrackedLink>
              </li>
              <li>
                <a href="https://www.facebook.com/regielyn.ugay" target="_blank" rel="noopener noreferrer" className="hover:text-[#D8B26E] transition-colors">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,248,242,0.1)] pt-6 flex justify-between items-center font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.18em] uppercase text-[rgba(255,248,242,0.5)] max-[720px]:flex-col max-[720px]:gap-[14px] max-[720px]:text-center">
          <span>© 2026 Cathaleya Souvenir · Est. 2021</span>
          <div className="flex items-center gap-[14px] text-[#D8B26E] font-[family-name:var(--font-bebas)]">
            <div className="h-px w-6 bg-[#D8B26E] opacity-60" />
            <StarOrnament />
            <div className="h-px w-6 bg-[#D8B26E] opacity-60" />
          </div>
          <span>Personalized · Thoughtful · Timeless</span>
        </div>

        {/* Legal links */}
        <div className="mt-4 flex justify-center items-center gap-6 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.16em] uppercase text-[rgba(255,248,242,0.35)]">
          <Link href="/privacy-policy" className="hover:text-[rgba(255,248,242,0.6)] transition-colors">
            Privacy Policy
          </Link>
          <span className="text-[rgba(255,248,242,0.2)]">·</span>
          <Link href="/terms-of-use" className="hover:text-[rgba(255,248,242,0.6)] transition-colors">
            Terms of Use
          </Link>
        </div>

        <div className="mt-4 text-center font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.14em] text-[rgba(255,248,242,0.3)]">
          Crafted by{" "}
          <a
            href="https://dumlaoandco.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[rgba(255,248,242,0.6)] transition-colors"
          >
            Dumlao &amp; Co. Productions
          </a>
        </div>
      </div>
    </footer>
  );
}
