"use client";

import { motion } from "framer-motion";
import {
  EditorialStarburst,
  FloatingCoinIllustration,
  PlayfulCurvedArrow,
} from "@/components/EditorialGraphics";

const BREAKDOWN_SLICES = [
  {
    name: "Nisesh Tamang",
    amount: "Rs. 27,000",
    widthPct: 51.1,
    swatch: "bg-[#EAE2FF] border-[#171717]/20",
    bar: "bg-[#EAE2FF]",
  },
  {
    name: "Atit Lawati",
    amount: "Rs. 20,000",
    widthPct: 37.9,
    swatch: "bg-[#C6FF62] border-[#171717]/20",
    bar: "bg-[#C6FF62]",
  },
  {
    name: "Subodh Mainaili",
    amount: "Rs. 5,000",
    widthPct: 9.5,
    swatch: "bg-[#171717] border-[#171717]",
    bar: "bg-[#171717]",
  },
  {
    name: "Nishesh Poudyal",
    amount: "Rs. 800",
    widthPct: 1.5,
    swatch: "bg-[#8057FF] border-[#171717]/20",
    bar: "bg-[#8057FF] min-w-[8px]",
  },
];

export function GrandTotalSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-28">
      {/* Hairline subtle studio grid behind grand total */}
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 -z-10 opacity-75"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[34px] border-2 border-[#171717] bg-[#F8F7F4] p-7 studio-card-shadow sm:rounded-[44px] sm:p-12 lg:p-16"
        >
          {/* Tilted Floating Stamp Top-Right */}
          <div className="pointer-events-none absolute -top-5 right-6 hidden rotate-3 items-center gap-2 rounded-full border-2 border-[#171717] bg-[#C6FF62] px-4 py-1.5 font-mono text-xs font-extrabold tracking-wider text-[#171717] uppercase shadow-[4px_4px_0px_#171717] sm:flex">
            <span>STILL WAITING</span>
            <span>•</span>
            <span>0% PAID</span>
          </div>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Dominant Monumental Typography */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#171717]/15 bg-[#EAE2FF] px-4 py-1.5 font-mono text-xs font-bold tracking-[0.2em] text-[#171717] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#8057FF]" />
                <span>THE GRAND TOTAL</span>
              </div>

              <div className="relative mt-6 inline-block max-w-full">
                {/* Sweeping Lime Graphic Highlight */}
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1 left-0 h-[0.26em] -rotate-1 rounded-xl bg-[#C6FF62] sm:bottom-2"
                />
                <h2 className="font-display relative z-10 text-[clamp(2.2rem,5vw,5rem)] leading-[0.94] font-extrabold tracking-[-0.04em] whitespace-nowrap text-[#171717] tabular-nums">
                  Rs. 52,800
                </h2>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <p className="max-w-md text-lg font-semibold text-[#171717]/75 sm:text-2xl">
                  That&apos;s the amount we&apos;re still waiting for.
                </p>
                <EditorialStarburst
                  className="hidden h-10 w-10 sm:block"
                  fill="#8057FF"
                  stroke="#171717"
                />
              </div>
            </div>

            {/* Right Asymmetric Editorial Split Tally */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative rounded-[26px] border-2 border-[#171717] bg-white p-6 shadow-[6px_6px_0px_#8057FF]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#171717]/60 uppercase">
                    THE MATH
                  </span>
                  <FloatingCoinIllustration
                    variant="lavender"
                    className="-mt-10 -mr-4 h-16 w-16"
                  />
                </div>

                {/* Proportional Visual Stacked Bar */}
                <div className="mb-5 flex h-3.5 w-full overflow-hidden rounded-full border border-[#171717]/20 bg-[#F8F7F4]">
                  {BREAKDOWN_SLICES.map((s) => (
                    <div
                      key={s.name}
                      style={{ width: `${s.widthPct}%` }}
                      className={`${s.bar} h-full border-r border-[#171717]/15 last:border-r-0`}
                      title={`${s.name}: ${s.amount}`}
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  {BREAKDOWN_SLICES.map((s) => (
                    <div
                      key={s.name}
                      className="flex items-center justify-between gap-2 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-3.5 w-3.5 rounded-full border ${s.swatch}`}
                        />
                        <span className="font-semibold text-[#171717]">
                          {s.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#171717] tabular-nums">
                        {s.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#171717]/20 pt-4">
                  <span className="font-mono text-xs font-extrabold tracking-widest text-[#8057FF] uppercase">
                    TOTAL DUE
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#171717] tabular-nums">
                    Rs. 52,800
                  </span>
                </div>
              </div>

              <div className="mt-4 hidden justify-end lg:flex">
                <PlayfulCurvedArrow className="h-12 w-20" stroke="#8057FF" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
