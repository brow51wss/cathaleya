const StarOrnament = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[14px] h-[14px]">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
  </svg>
);

const testimonials = [
  {
    quote: "The souvenirs were beautiful and so well-made. Our guests kept asking where we got them — it really made our wedding feel complete.",
    name: "Maria & John",
    role: "Wedding · 2025",
    initial: "M",
  },
  {
    quote: "Regielyn and her team handled our 300-pc corporate giveaway flawlessly. Designs were on-brand and delivery was on the dot.",
    name: "Anton R.",
    role: "Corporate Client",
    initial: "A",
  },
  {
    quote: "Sobrang ganda ng baptism keepsake namin para kay baby Jacob — every detail was thoughtful. Thank you Cathaleya!",
    name: "Liza dela Cruz",
    role: "Baptism · 2025",
    initial: "L",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#F5E3E0] py-[110px]" id="testimonials">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Section head */}
        <div className="text-center max-w-[680px] mx-auto mb-16">
          <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#C62839] mb-[18px]">
            Kind Words
          </div>
          <div className="flex items-center justify-center gap-[14px] text-[#D8B26E] font-[family-name:var(--font-bebas)]">
            <div className="h-px w-12 bg-[#D8B26E] opacity-60" />
            <StarOrnament />
            <div className="h-px w-12 bg-[#D8B26E] opacity-60" />
          </div>
          <h2 className="font-[family-name:var(--font-bebas)] font-medium text-[54px] leading-[1.08] mt-[14px] text-[#1F1F1F] max-[720px]:text-[36px]">
            Loved by <em className="font-[family-name:var(--font-dancing)] not-italic text-[#C62839]">hundreds</em> of clients
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 max-[1100px]:grid-cols-1">
          {testimonials.map(({ quote, name, role, initial }) => (
            <article key={name} className="bg-[#FFF8F2] p-[38px_32px] border border-[rgba(31,31,31,0.06)] relative">
              <div className="font-[family-name:var(--font-bebas)] text-[80px] text-[#C62839] absolute top-[6px] right-6 leading-none italic opacity-[0.18] select-none">
                &ldquo;
              </div>
              <div className="text-[#D8B26E] text-[14px] tracking-[3px] mb-[18px]">★★★★★</div>
              <blockquote className="m-0 mb-[26px] font-[family-name:var(--font-dancing)] text-[21px] leading-[1.4] text-[#1F1F1F]">
                {quote}
              </blockquote>
              <div className="flex items-center gap-[14px] border-t border-[rgba(31,31,31,0.07)] pt-5">
                <div className="w-[42px] h-[42px] rounded-full bg-[#B89A8A] text-[#FFF8F2] flex items-center justify-center font-[family-name:var(--font-bebas)] text-[18px] flex-shrink-0">
                  {initial}
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#1F1F1F]">{name}</div>
                  <div className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.15em] uppercase text-[#6B5E55] mt-[2px]">
                    {role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
