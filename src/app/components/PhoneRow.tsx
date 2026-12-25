import type { Screen } from "./caseData";

const MONO = "'JetBrains Mono', monospace";

/** Phone screenshots side by side. On small screens the row swipes sideways. */
export function PhoneRow({ screens, hero = false }: { screens: Screen[]; hero?: boolean }) {
  return (
    <div
      className={`flex gap-[16px] lg:gap-[20px] overflow-x-auto snap-x snap-mandatory sm:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        hero ? "sm:justify-center sm:gap-[28px] lg:gap-[40px] rounded-[22px] border border-[rgba(244,242,240,0.08)] bg-[#141416] p-[24px] sm:p-[40px]" : ""
      }`}
    >
      {screens.map((s, i) => (
        <figure
          key={s.src}
          className={`m-0 flex flex-col gap-[12px] snap-center shrink-0 w-[62vw] max-w-[250px] sm:shrink sm:w-auto sm:flex-1 ${hero ? "sm:max-w-[260px]" : "sm:max-w-[240px]"}`}
        >
          <img
            src={s.src}
            alt={s.alt}
            width={786}
            height={1704}
            loading={hero && i < 2 ? "eager" : "lazy"}
            className="block w-full h-auto rounded-[clamp(18px,2.4vw,30px)] border border-[rgba(244,242,240,0.16)]"
          />
          {s.caption && (
            <figcaption className="text-[#9a9ca1]" style={{ fontFamily: MONO, fontWeight: 600, fontSize: "11px", lineHeight: 1.55 }}>
              {s.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
