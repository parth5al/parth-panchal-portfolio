import { useEffect, useState } from "react";
import type { Prototype } from "./caseData";

const MONO = "'JetBrains Mono', monospace";
const BODY = "Inter, sans-serif";

// The prototype draws its own 393x852 phone; the frame leaves a margin around it.
const W = 440;
const H = 880;

const button = "inline-flex items-center justify-center min-h-[44px] rounded-[12px] px-[18px] tracking-[1.5px] transition-colors no-underline";
const buttonText = { fontFamily: MONO, fontWeight: 600, fontSize: "11px" };

/**
 * Loads on request, so the page stays light and scrolling isn't caught by the phone.
 * Small screens open it in its own tab instead, where it fills the display.
 */
export function PrototypeEmbed({ prototype }: { prototype: Prototype }) {
  const [live, setLive] = useState(false);
  const [scale, setScale] = useState(1);
  const url = `${import.meta.env.BASE_URL}${prototype.src}`;

  // keep the whole phone visible under the sticky bars on short windows
  useEffect(() => {
    const fit = () => setScale(Math.min(1, Math.max(0.6, (window.innerHeight - 130) / H)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-[32px] lg:gap-[40px] items-center lg:items-start">
      <div className="relative hidden md:block shrink-0" style={{ width: W * scale, height: H * scale }}>
        {live ? (
          <iframe
            src={url}
            title={prototype.title}
            className="absolute left-0 top-0 border-0 origin-top-left"
            style={{ width: W, height: H, transform: `scale(${scale})` }}
          />
        ) : (
          <button
            onClick={() => setLive(true)}
            className="group absolute inset-0 m-auto cursor-pointer rounded-[52px] overflow-hidden border-[10px] border-[#1d1d1f] bg-[#1d1d1f] p-0"
            style={{ width: 393 * scale, height: 852 * scale }}
          >
            <img src={prototype.poster} alt="" loading="lazy" className="block size-full object-cover opacity-45 group-hover:opacity-60 transition-opacity" />
            <span className={`${button} absolute inset-0 m-auto h-[48px] w-[210px] bg-[#ed1c24] text-[#0a0a0b]`} style={buttonText}>
              START PROTOTYPE
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-[24px] min-w-0 w-full lg:pt-[24px]">
        <span className="text-[#ed1c24] tracking-[2px]" style={buttonText}>THINGS TO TRY</span>
        <ol className="m-0 p-0 list-none flex flex-col">
          {prototype.tries.map((t, i) => (
            <li key={t} className="flex gap-[14px] py-[14px] border-t border-[rgba(244,242,240,0.1)] text-[#f4f2f0]" style={{ fontFamily: BODY, fontSize: "16px", lineHeight: 1.55 }}>
              <span className="text-[#9a9ca1]" style={{ ...buttonText, lineHeight: "25px" }}>{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className={`${button} self-start bg-[#ed1c24] text-[#0a0a0b] md:bg-transparent md:text-[#f4f2f0] border border-[#ed1c24] md:border-[rgba(244,242,240,0.2)] hover:bg-[#ed1c24] hover:text-[#0a0a0b] hover:border-[#ed1c24]`}
          style={buttonText}
        >
          <span className="md:hidden">OPEN THE PROTOTYPE ↗</span>
          <span className="hidden md:inline">OPEN IN A NEW TAB ↗</span>
        </a>
      </div>
    </div>
  );
}
