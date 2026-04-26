const StarOrnament = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[14px] h-[14px]">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
  </svg>
);

const occasions = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M24 8c-4 0-8 3-8 8s3 9 8 13c5-4 8-8 8-13s-4-8-8-8z" />
        <path d="M16 26v14h16V26" />
        <path d="M12 40h24" />
      </svg>
    ),
    title: "Wedding\nSouvenirs",
    desc: "Elegant favors, ceremony keepsakes, and personalized giveaways for the day you'll never forget.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="24" cy="20" r="10" />
        <path d="M14 30c-3 4-4 8-4 12h28c0-4-1-8-4-12" />
        <path d="M24 6v4M20 8l4 2 4-2" />
      </svg>
    ),
    title: "Birthday &\nBaptism Keepsakes",
    desc: "Soft, sentimental designs that mark milestones — from baby's first year to grand celebrations.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="8" y="14" width="32" height="26" rx="1" />
        <path d="M16 14V8h16v6" />
        <path d="M8 22h32" />
      </svg>
    ),
    title: "Corporate\nGiveaways",
    desc: "Branded jerseys, polos, calendars, and event swag — fully sublimated and on-brand.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M10 18h28l-3 22H13z" />
        <path d="M16 18c0-6 3-10 8-10s8 4 8 10" />
        <path d="M20 26v6M28 26v6" />
      </svg>
    ),
    title: "Custom Gift\nPackaging",
    desc: "Beautifully wrapped, ribbon-tied, and tagged — every souvenir arrives ready to give.",
  },
];

export default function Occasions() {
  return (
    <section className="bg-[#FFF8F2] py-[110px]" id="occasions">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Section head */}
        <div className="text-center max-w-[680px] mx-auto mb-16">
          <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#C62839] mb-[18px]">
            What We Create
          </div>
          <div className="flex items-center justify-center gap-[14px] text-[#D8B26E] font-[family-name:var(--font-bebas)]">
            <div className="h-px w-12 bg-[#D8B26E] opacity-60" />
            <StarOrnament />
            <div className="h-px w-12 bg-[#D8B26E] opacity-60" />
          </div>
          <h2 className="font-[family-name:var(--font-bebas)] font-medium text-[54px] leading-[1.08] mt-[14px] mb-5 text-[#1F1F1F] max-[720px]:text-[36px]">
            Souvenirs for every <em className="font-[family-name:var(--font-dancing)] not-italic text-[#C62839]">occasion</em>
          </h2>
          <p className="text-[#6B5E55] text-base leading-[1.7]">
            Whether you're planning an intimate ceremony or a 500-guest celebration, we design custom keepsakes that match your story, your style, and your budget.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 gap-[22px] max-[1100px]:grid-cols-2 max-[720px]:grid-cols-1">
          {occasions.map(({ icon, title, desc }) => (
            <article
              key={title}
              className="bg-white border border-[rgba(31,31,31,0.07)] p-[34px_26px] transition-all duration-[250ms] cursor-pointer relative hover:border-[#C62839] hover:-translate-y-[3px] hover:shadow-[0_24px_40px_-28px_rgba(31,31,31,0.25)]"
            >
              <div className="w-[42px] h-[42px] text-[#C62839] mb-6">{icon}</div>
              <h3 className="font-[family-name:var(--font-bebas)] text-[24px] leading-[1.15] mb-2 font-medium whitespace-pre-line">
                {title}
              </h3>
              <p className="text-[#6B5E55] text-[13.5px] leading-[1.6] mb-6">{desc}</p>
              <a href="#" className="font-[family-name:var(--font-montserrat)] font-semibold text-[10px] tracking-[0.2em] uppercase text-[#C62839] inline-flex items-center gap-2">
              {/* Hide  Explore <span className="transition-transform duration-200 group-hover:translate-x-1">→</span> */}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
