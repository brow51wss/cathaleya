const steps = [
  { num: "01", title: "Inquire", desc: "Tell us about your event, your guest count, and what you have in mind. We'll get back within 24 hours." },
  { num: "02", title: "Design", desc: "We create custom mockups for your approval — tailored to your theme, colors, and budget." },
  { num: "03", title: "Craft", desc: "Once approved, our team carefully produces and packages every piece with the care it deserves." },
  { num: "04", title: "Deliver", desc: "Your finished souvenirs arrive on time, ready to be cherished by every guest at your celebration." },
];

export default function Process() {
  return (
    <section className="bg-[#1F1F1F] text-[#FFF8F2] py-[120px]" id="process">
      <div className="max-w-[1280px] mx-auto px-10">
        {/* Section head */}
        <div className="text-center max-w-[680px] mx-auto mb-16">
          <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#D8B26E] mb-[18px]">
            How It Works
          </div>
          <h2 className="font-[family-name:var(--font-bebas)] font-medium text-[54px] leading-[1.08] mb-5 text-[#FFF8F2] max-[720px]:text-[36px]">
            From idea to <em className="font-[family-name:var(--font-dancing)] not-italic text-[#D8B26E]">keepsake,</em> in four simple steps
          </h2>
          <p className="text-[rgba(255,248,242,0.7)] text-base leading-[1.7]">
            A clear, friendly process designed to take the stress out of planning — so you can focus on the celebration.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-4 gap-9 mt-[30px] max-[1100px]:grid-cols-2 max-[720px]:grid-cols-1">
          {steps.map(({ num, title, desc }) => (
            <div key={num} className="relative pt-[34px] border-t border-[rgba(255,248,242,0.18)]">
              <div className="font-[family-name:var(--font-dancing)] text-[48px] text-[#D8B26E] leading-none mb-[18px]">
                {num}
              </div>
              <h4 className="font-[family-name:var(--font-bebas)] text-[26px] font-medium text-[#FFF8F2] mb-[10px]">
                {title}
              </h4>
              <p className="text-[rgba(255,248,242,0.7)] text-[14px] leading-[1.65]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
