"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  CardAbstractArt,
  PlayfulCurvedArrow,
} from "@/components/EditorialGraphics";

interface EditorialPersonCard {
  index: string;
  name: string;
  amount: string;
  shareLabel: string;
  status: string;
  progress: number;
  variant: "lavender" | "lime" | "ink" | "purple";
  staggerClass: string;
  vibeNote: string;
}

const PEOPLE_CARDS: EditorialPersonCard[] = [
  {
    index: "01",
    name: "NISESH TAMANG",
    amount: "Rs. 27,000",
    shareLabel: "51% OF GRAND TOTAL",
    status: "UNPAID",
    progress: 0,
    variant: "lavender",
    staggerClass: "md:mt-0",
    vibeNote: "Lead contributor to the waiting list",
  },
  {
    index: "02",
    name: "ATIT LAWATI",
    amount: "Rs. 20,000",
    shareLabel: "38% OF GRAND TOTAL",
    status: "UNPAID",
    progress: 0,
    variant: "lime",
    staggerClass: "md:mt-10",
    vibeNote: "Round number, easy to transfer",
  },
  {
    index: "03",
    name: "SUBODH MAINAILI",
    amount: "Rs. 5,000",
    shareLabel: "9.5% OF GRAND TOTAL",
    status: "UNPAID",
    progress: 0,
    variant: "ink",
    staggerClass: "md:mt-0",
    vibeNote: "One quick tap away from freedom",
  },
  {
    index: "04",
    name: "NISHESH POUDYAL",
    amount: "Rs. 800",
    shareLabel: "1.5% OF GRAND TOTAL",
    status: "UNPAID",
    progress: 0,
    variant: "purple",
    staggerClass: "md:mt-10",
    vibeNote: "Smallest bill on the board — easiest win",
  },
];

export function EditorialPaymentCards() {
  return (
    <section
      id="payment-list"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Editorial Section Heading */}
      <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-16 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#8057FF] uppercase">
            <span>01 — 04</span>
            <span className="text-[#171717]/30">/</span>
            <span className="text-[#171717]">PENDING ROLL CALL</span>
          </div>
          <h2 className="font-display text-[clamp(2.35rem,6vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-[#171717] uppercase">
            THE PEOPLE WE&apos;RE
            <br />
            WAITING FOR<span className="text-[#8057FF]">.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:text-right"
        >
          <p className="text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
            Four names. One deadline.{" "}
            <span className="rounded-md bg-[#C6FF62] px-2 py-0.5 whitespace-nowrap">
              Rs. 52,800.
            </span>
          </p>
          <PlayfulCurvedArrow
            className="hidden h-12 w-20 lg:block"
            stroke="#171717"
          />
        </motion.div>
      </div>

      {/* Asymmetrical Staggered 2x2 Editorial Grid */}
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-8">
        {PEOPLE_CARDS.map((card, idx) => {
          const isDarkSurface =
            card.variant === "ink" || card.variant === "purple";
          const theme = {
            lavender: {
              bg: "bg-[#EAE2FF] text-[#171717] border-[#171717]/15 hover:border-[#171717]",
              indexPill: "bg-white/80 text-[#171717] border-[#171717]/12",
              statusBadge: "bg-[#171717] text-[#C6FF62]",
              dot: "bg-[#FF5B5B]",
              muted: "text-[#171717]/65",
              divider: "border-[#171717]/12",
              trackBg: "bg-[#171717]/12",
              trackAccent: "bg-[#8057FF]",
              sharePill: "bg-[#8057FF]/12 text-[#8057FF]",
            },
            lime: {
              bg: "bg-[#C6FF62] text-[#171717] border-[#171717]/15 hover:border-[#171717]",
              indexPill: "bg-[#171717]/10 text-[#171717] border-[#171717]/12",
              statusBadge: "bg-[#171717] text-white",
              dot: "bg-[#FF5B5B]",
              muted: "text-[#171717]/70",
              divider: "border-[#171717]/15",
              trackBg: "bg-[#171717]/15",
              trackAccent: "bg-[#171717]",
              sharePill: "bg-[#171717]/10 text-[#171717]",
            },
            ink: {
              bg: "bg-[#171717] text-[#F8F7F4] border-[#171717]",
              indexPill: "bg-white/10 text-[#C6FF62] border-white/15",
              statusBadge: "bg-[#8057FF] text-white",
              dot: "bg-[#C6FF62]",
              muted: "text-[#F8F7F4]/65",
              divider: "border-white/12",
              trackBg: "bg-white/15",
              trackAccent: "bg-[#C6FF62]",
              sharePill: "bg-[#C6FF62]/15 text-[#C6FF62]",
            },
            purple: {
              bg: "bg-[#8057FF] text-white border-[#171717]",
              indexPill: "bg-[#171717]/25 text-[#C6FF62] border-white/20",
              statusBadge: "bg-[#C6FF62] text-[#171717]",
              dot: "bg-[#FF5B5B]",
              muted: "text-white/75",
              divider: "border-white/20",
              trackBg: "bg-white/20",
              trackAccent: "bg-[#C6FF62]",
              sharePill: "bg-[#171717]/25 text-[#C6FF62]",
            },
          }[card.variant];

          return (
            <motion.article
              key={card.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[30px] border-2 p-7 studio-card-shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-[8px_10px_0px_#171717] sm:p-8 ${theme.bg} ${card.staggerClass}`}
            >
              {/* Bespoke Abstract Card Artwork */}
              <CardAbstractArt variant={card.variant} />

              {/* Top Row: Editorial Number + Modern Status Label */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold tracking-widest ${theme.indexPill}`}
                >
                  {card.index}
                </span>

                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] uppercase ${theme.statusBadge}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${theme.dot}`}
                    aria-hidden="true"
                  />
                  {card.status}
                </span>
              </div>

              {/* Center Piece: Name + Monumental Oversized Amount */}
              <div className="relative z-10 my-9">
                <span
                  className={`inline-block rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider uppercase ${theme.sharePill}`}
                >
                  {card.shareLabel}
                </span>

                <h3 className="font-display mt-3.5 text-2xl font-extrabold tracking-tight uppercase sm:text-[28px]">
                  {card.name}
                </h3>

                <p className="font-display mt-2 text-[clamp(2.5rem,4.5vw,3.6rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
                  {card.amount}
                </p>

                <p className={`mt-3 text-xs font-medium ${theme.muted}`}>
                  {card.vibeNote}
                </p>
              </div>

              {/* Bottom Minimal Payment Progress Indicator */}
              <div
                className={`relative z-10 border-t pt-5 ${theme.divider}`}
              >
                <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-wider uppercase">
                  <span className={theme.muted}>PAYMENT PROGRESS</span>
                  <span className="tabular-nums">{card.progress}%</span>
                </div>

                {/* Minimal Editorial Segmented Progress Indicator */}
                <div className="grid grid-cols-10 gap-1.5">
                  {Array.from({ length: 10 }).map((_, segIdx) => (
                    <span
                      key={segIdx}
                      className={`h-2 rounded-full transition-colors ${
                        segIdx < card.progress / 10
                          ? theme.trackAccent
                          : theme.trackBg
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span
                    className={`font-mono text-[10px] tracking-wider uppercase ${theme.muted}`}
                  >
                    DUE DEC 20, 2026
                  </span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isDarkSurface
                        ? "bg-white/15 text-[#C6FF62]"
                        : "bg-[#171717]/10 text-[#171717]"
                    }`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
