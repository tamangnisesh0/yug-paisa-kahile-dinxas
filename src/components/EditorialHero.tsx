"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  EditorialStarburst,
  FloatingCoinIllustration,
  PlayfulCurvedArrow,
} from "@/components/EditorialGraphics";

const MARQUEE_ITEMS = [
  "PAYMENT DEADLINE: DECEMBER 20, 2026",
  "RS. 52,000 STILL WAITING",
  "THREE NAMES • ZERO EXCUSES",
  "PAISA CHAI KAHILE AAUNE HO?",
  "SETTLE UP BEFORE DEC 20",
];

export function EditorialHero() {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden pt-24 sm:pt-28">
      {/* Subtle Paper Dot Matrix + Soft Editorial Color Wash */}
      <div
        aria-hidden="true"
        className="editorial-dot-bg pointer-events-none absolute inset-0 -z-10 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-[380px] w-[380px] rounded-full bg-[#EAE2FF] opacity-80 blur-3xl sm:h-[480px] sm:w-[480px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-[-12%] -z-10 h-[280px] w-[280px] rounded-full bg-[#C6FF62]/45 blur-3xl sm:h-[360px] sm:w-[360px]"
      />

      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16">
        {/* Top Metadata Row: Vibrant Purple Deadline Pill + Editorial Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4 sm:mb-9"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#8057FF] px-4 py-2 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[4px_4px_0px_#171717] sm:px-5 sm:py-2.5 sm:text-[13px]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C6FF62] opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C6FF62]" />
            </span>
            <span>PAYMENT DEADLINE: DECEMBER 20</span>
          </div>

          <div className="hidden items-center gap-3 font-mono text-xs font-semibold tracking-wider text-[#171717]/55 uppercase md:flex">
            <span>EDITION 2026</span>
            <span className="h-1 w-1 rounded-full bg-[#171717]/30" />
            <span>3 PENDING</span>
            <span className="h-1 w-1 rounded-full bg-[#171717]/30" />
            <span className="text-[#8057FF]">RS. 52,000</span>
          </div>
        </motion.div>

        {/* Monumental Oversized Editorial Headline + Floating Abstract Graphics */}
        <div className="relative">
          {/* Floating Coin Top-Right (Desktop) */}
          <div className="pointer-events-none absolute -top-10 right-0 hidden lg:block">
            <FloatingCoinIllustration
              variant="lime"
              className="h-24 w-24 xl:h-28 xl:w-28"
            />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display relative z-10 text-[clamp(2.55rem,6.4vw,6rem)] leading-[0.96] font-extrabold tracking-[-0.04em] text-[#171717] uppercase"
          >
            <span className="inline-flex flex-wrap items-center gap-x-3 sm:gap-x-5">
              <span>YUG,</span>
              <span className="inline-flex items-center">
                <EditorialStarburst className="h-9 w-9 sm:h-14 sm:w-14 md:h-16 md:w-16" />
              </span>
              <span className="text-[#8057FF]">PAISA</span>
            </span>
            <br />
            <span className="inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-5">
              <span className="relative inline-block">
                <span className="relative z-10">KAHILE</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1 left-0 -z-0 h-[0.26em] -rotate-1 rounded-md bg-[#C6FF62]"
                />
              </span>
              <span>DINXAS?</span>
            </span>
          </motion.h1>
        </div>

        {/* Asymmetric Editorial Lower Composition */}
        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:mt-11 lg:grid-cols-12">
          {/* Left: Playful Subtitle + Rounded Action Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="max-w-xl text-lg leading-relaxed font-medium text-[#171717]/78 sm:text-2xl sm:leading-snug">
              Just a friendly reminder that{" "}
              <span className="inline-block whitespace-nowrap rounded-md bg-[#EAE2FF] px-2 py-0.5 font-bold text-[#171717]">
                December 20
              </span>{" "}
              isn&apos;t getting any further away.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#payment-list"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8057FF] hover:shadow-[4px_4px_0px_#171717]"
              >
                <span>See Who Owes</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C6FF62] text-[#171717] transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <a
                href="#countdown"
                className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#EAE2FF] px-6 py-3.5 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C6FF62]"
              >
                <span>Watch the Clock</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Playful Arrow + Floating Coin + Editorial Mini Note */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-end lg:col-span-5"
          >
            <PlayfulCurvedArrow
              className="hidden h-16 w-24 shrink-0 sm:block"
              stroke="#8057FF"
            />

            <div className="relative flex items-center gap-4 rounded-[26px] border-2 border-[#171717] bg-white px-5 py-4 sticker-shadow-purple transition-transform duration-300 hover:-rotate-1">
              <FloatingCoinIllustration
                variant="purple"
                className="h-16 w-16 shrink-0"
              />
              <div>
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#8057FF] uppercase">
                  Current Status
                </p>
                <p className="font-display text-xl font-extrabold text-[#171717] tabular-nums">
                  Rs. 52,000 Unpaid
                </p>
                <p className="text-xs font-medium text-[#171717]/60">
                  3 friends • 0% recovered
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Kinetic Marquee Ribbon */}
      <div className="border-y border-[#171717]/12 bg-[#171717] py-3.5 text-[#F8F7F4]">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 whitespace-nowrap"
              >
                <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase sm:text-[13px]">
                  {item}
                </span>
                <span className="text-base text-[#C6FF62]">✦</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
