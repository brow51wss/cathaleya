const items = [
  "Quality Craftsmanship",
  "Personalized For You",
  "On-Time Delivery",
  "Made in Manila",
  "Bulk & Custom Orders",
];

export default function Marquee() {
  return (
    <div className="bg-[#F5E3E0] py-[18px] border-t border-b border-[rgba(31,31,31,0.07)]">
      <div className="max-w-[1280px] mx-auto px-10 flex justify-between items-center gap-[30px] flex-wrap font-[family-name:var(--font-dancing)] text-[20px] text-[#1F1F1F]">
        {items.map((item, i) => (
          <span key={item} className="flex items-center">
            {item}
            {i < items.length - 1 && (
              <span className="inline-block w-[5px] h-[5px] rounded-full bg-[#D8B26E] mx-[18px] align-middle" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
