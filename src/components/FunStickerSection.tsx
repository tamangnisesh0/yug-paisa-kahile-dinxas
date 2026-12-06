"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BellRing, Check, Copy, MessageCircle, PhoneCall, Sparkles } from "lucide-react";

const STICKERS = [
  {
    id: "bhai",
    message: "Bhai, paisa kahile pathaune?",
    tag: "NOTE #01",
    rotation: "-rotate-2",
    cardClass:
      "bg-[#C6FF62] text-[#171717] border-2 border-[#171717] sticker-shadow",
    badgeClass: "bg-[#171717] text-[#C6FF62]",
    Icon: Sparkles,
  },
  {
    id: "calling",
    message: "December 20 is calling.",
    tag: "INCOMING CALL",
    rotation: "rotate-2",
    cardClass:
      "bg-[#8057FF] text-white border-2 border-[#171717] sticker-shadow",
    badgeClass: "bg-[#C6FF62] text-[#171717]",
    Icon: PhoneCall,
  },
  {
    id: "online",
    message: "Online chau, paisa chai kata cha?",
    tag: "ACTIVE NOW",
    rotation: "-rotate-1",
    cardClass:
      "bg-[#EAE2FF] text-[#171717] border-2 border-[#171717] sticker-shadow-purple",
    badgeClass: "bg-white text-[#171717] border border-[#171717]/15",
    Icon: MessageCircle,
    showOnlineDot: true,
  },
  {
    id: "999",
    message: "Friendly reminder number 999.",
    tag: "STAMP #999",
    rotation: "rotate-1",
    cardClass:
      "bg-[#171717] text-[#F8F7F4] border-2 border-[#171717] sticker-shadow-lime",
    badgeClass: "bg-[#C6FF62] text-[#171717]",
    Icon: BellRing,
  },
];

export function FunStickerSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be unavailable in restricted contexts; still give playful visual confirmation
    }
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      {/* Header */}
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#8057FF] uppercase">
            <span>GENTLE NUDGES</span>
          </span>
          <h2 className="font-display mt-4 text-[clamp(2.1rem,5.2vw,4rem)] leading-[0.96] font-extrabold tracking-[-0.04em] text-[#171717] uppercase">
            SUBTLE HINTS<span className="text-[#8057FF]">.</span>
          </h2>
        </div>

        <p className="font-mono text-xs font-semibold tracking-wider text-[#171717]/55 uppercase">
          Tap any sticker to copy &amp; send 💸
        </p>
      </div>

      {/* Playful Asymmetric Sticker Wall */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {STICKERS.map((sticker, idx) => {
          const Icon = sticker.Icon;
          const isCopied = copiedId === sticker.id;

          return (
            <motion.button
              key={sticker.id}
              type="button"
              onClick={() => void handleCopy(sticker.id, sticker.message)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              whileHover={{ scale: 1.025, rotate: 0 }}
              whileTap={{ scale: 0.985 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex min-h-[188px] w-full cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left transition-shadow sm:p-8 ${sticker.cardClass} ${sticker.rotation} ${
                idx % 2 === 1 ? "md:translate-y-4" : ""
              }`}
            >
              {/* Top Sticker Badge Row */}
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-extrabold tracking-wider uppercase ${sticker.badgeClass}`}
                >
                  {sticker.showOnlineDot ? (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" />
                  )}
                  <span>{sticker.tag}</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider uppercase transition ${
                    isCopied
                      ? "bg-[#C6FF62] text-[#171717] ring-1 ring-[#171717]"
                      : sticker.id === "calling" || sticker.id === "999"
                        ? "border border-white/25 bg-white/15 text-white group-hover:bg-white/25"
                        : "border border-[#171717]/15 bg-[#171717]/8 text-[#171717] group-hover:bg-[#171717]/15"
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>COPY</span>
                    </>
                  )}
                </span>
              </div>

              {/* Expressive Sticker Typography */}
              <p className="font-display mt-6 text-[clamp(1.6rem,3.1vw,2.4rem)] leading-[1.06] font-extrabold tracking-[-0.03em]">
                &ldquo;{sticker.message}&rdquo;
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
