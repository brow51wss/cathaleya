import Image from "next/image";

const pillars = [
  { num: "01", title: "Quality Craftsmanship", desc: "Made with care and attention to every detail." },
  { num: "02", title: "Personalized For You", desc: "Custom designs that make each piece special." },
  { num: "03", title: "On-Time Delivery", desc: "Reliable service for your important events." },
  { num: "04", title: "Made in Manila", desc: "Proudly crafted for our local and global clients." },
];

export default function About() {
  return (
    <section
      className="py-[120px] bg-gradient-to-b from-[#FFF8F2] to-[#FBF1E8]"
      id="about"
    >
      <div className="max-w-[1280px] mx-auto px-10 grid grid-cols-2 gap-20 items-center max-[1100px]:grid-cols-1 max-[1100px]:gap-[50px]">
        {/* Image */}
        <div>
          <Image
            src="/images/team-bossC.jpg"
            alt="Cathaleya Souvenir custom team shirts at a real event"
            width={700}
            height={560}
            className="w-full h-[560px] object-cover shadow-[0_30px_60px_-30px_rgba(31,31,31,0.4)] max-[1100px]:h-[420px]"
          />
        </div>

        {/* Copy */}
        <div>
          <div className="font-[family-name:var(--font-montserrat)] font-semibold text-[11px] tracking-[0.22em] uppercase text-[#C62839] mb-[18px]">
            About Cathaleya
          </div>
          <h2 className="font-[family-name:var(--font-bebas)] font-medium text-[54px] leading-[1.05] mb-6 text-[#1F1F1F] max-[720px]:text-[36px]">
            Crafted with <em className="font-[family-name:var(--font-dancing)] not-italic text-[#C62839]">care,</em> given with love.
          </h2>
          <p className="text-[#6B5E55] text-base leading-[1.75] mb-[30px]">
            Since 2021, Cathaleya Souvenir has been the trusted partner of couples, families, and businesses across Manila — designing and producing thoughtful keepsakes that make every occasion feel personal. Every order is handled with attention to detail, from the first sketch to the final ribbon.
          </p>

          <div className="grid grid-cols-2 gap-x-[30px] gap-y-[22px] mb-[38px]">
            {pillars.map(({ num, title, desc }) => (
              <div key={num} className="flex gap-[14px]">
                <div className="font-[family-name:var(--font-dancing)] text-[30px] text-[#D8B26E] leading-none flex-shrink-0">
                  {num}
                </div>
                <div>
                  <h4 className="font-[family-name:var(--font-poppins)] text-[18px] font-medium mb-1 text-[#1F1F1F]">
                    {title}
                  </h4>
                  <p className="text-[#6B5E55] text-[13.5px] leading-[1.55]">{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
