import TrackedLink from "@/components/TrackedLink";

export default function Topbar() {
  return (
    <div className="bg-[#1F1F1F] text-[#EAE1D6] font-[family-name:var(--font-montserrat)] text-[11px] tracking-[0.14em] uppercase">
      <div className="max-w-[1280px] mx-auto px-10 flex justify-between items-center py-[10px]">
        <div className="hidden md:flex gap-7 items-center">
          <span className="inline-flex items-center gap-2">
            <svg className="w-3 h-3 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Sta. Cruz, Manila — Proudly Filipino-made
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="w-3 h-3 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92V21a1 1 0 0 1-1.11 1A19.86 19.86 0 0 1 2 3.11 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.27 1L7 9.27a16 16 0 0 0 7.73 7.73l1.5-1.82a1 1 0 0 1 1-.27l4 1a1 1 0 0 1 .77 1z" />
            </svg>
            <TrackedLink
              href="tel:+639166973667"
              eventName="phone_click"
              eventParams={{ phone_number: "+639166973667", click_source: "topbar" }}
              className="hover:text-white transition-colors"
            >0916&nbsp;697&nbsp;3667</TrackedLink>
            {" · "}
            <TrackedLink
              href="tel:+639503416819"
              eventName="phone_click"
              eventParams={{ phone_number: "+639503416819", click_source: "topbar" }}
              className="hover:text-white transition-colors"
            >0950&nbsp;341&nbsp;6819</TrackedLink>
          </span>
        </div>
        <div className="flex gap-[18px] items-center text-[#D8B26E]">
          <a href="https://www.facebook.com/regielyn.ugay" target="_blank" rel="noopener noreferrer" className="opacity-85 hover:opacity-100 transition-opacity">Facebook</a>
        </div>
      </div>
    </div>
  );
}
