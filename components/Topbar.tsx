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
        </div>
      </div>
    </div>
  );
}
