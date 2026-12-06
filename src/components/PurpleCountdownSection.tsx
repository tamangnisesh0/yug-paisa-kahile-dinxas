"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EditorialStarburst } from "@/components/EditorialGraphics";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
  overdueDays: number;
}

function getTimeLeft(): TimeParts {
  // December 20, 2026 23:59:59 in user's local timezone
  const target = new Date(2026, 11, 20, 23, 59, 59, 999).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPassed: true,
      overdueDays: Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24)),
    };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    isPassed: false,
    overdueDays: 0,
  };
}

function CountdownUnit({
  value,
  label,
  highlight = false,
}: {
  value: number;
  label: string;
  highlight?: boolean;
}) {
  const padded = String(value).padStart(2, "0");

  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-5 transition-transform duration-300 hover:-translate-y-1 sm:rounded-[30px] sm:p-7 ${
        highlight
          ? "border-[#C6FF62] bg-[#171717] shadow-[0_18px_40px_-18px_rgba(23,23,23,0.6)]"
          : "border-white/20 bg-[#171717]/22 backdrop-blur-sm"
      }`}
    >
      {/* Top corner indicator */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#C6FF62] uppercase sm:text-xs">
          {label}
        </span>
        <span
          className={`h-2 w-2 rounded-full ${
            highlight ? "animate-pulse bg-[#C6FF62]" : "bg-white/30"
          }`}
        />
      </div>

      {/* Huge animated white digit */}
      <div className="relative mt-5 flex h-16 items-center overflow-hidden sm:mt-8 sm:h-24 md:h-28">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -26, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="font-display tabular-nums text-[clamp(2.85rem,7.2vw,5.75rem)] leading-none font-extrabold tracking-[-0.04em] text-white"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Lime accent footer hairline */}
      <div className="mt-4 flex items-center gap-2 sm:mt-6">
        <div
          className={`h-1.5 rounded-full transition-all duration-300 ${
            highlight
              ? "w-14 bg-[#C6FF62]"
              : "w-9 bg-[#C6FF62]/75 group-hover:w-14"
          }`}
        />
        <div className="h-1.5 w-1.5 rounded-full bg-white/35" />
      </div>
    </div>
  );
}

export function PurpleCountdownSection() {
  const [time, setTime] = useState<TimeParts | null>(null);
  const [timezone, setTimezone] = useState("");

  useEffect(() => {
    try {
      setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone || "Local");
    } catch {
      setTimezone("Local Time");
    }
    const tick = () => setTime(getTimeLeft());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[34px] border-2 border-[#171717] bg-[#8057FF] px-6 py-10 text-white shadow-[10px_10px_0px_#171717] sm:rounded-[44px] sm:px-12 sm:py-16"
      >
        {/* Decorative background geometry */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          fill="none"
          className="pointer-events-none absolute -top-16 -right-24 h-[420px] w-[520px] opacity-20"
        >
          <circle cx="520" cy="210" r="220" stroke="#C6FF62" strokeWidth="2" />
          <circle
            cx="520"
            cy="210"
            r="155"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="10 10"
          />
          <circle cx="520" cy="210" r="90" stroke="#C6FF62" strokeWidth="2" />
        </svg>

        {/* Top Editorial Bar */}
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#C6FF62] px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#171717] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#171717]" />
              <span>TARGET • DECEMBER 20, 2026</span>
            </div>
            <h2 className="font-display text-[clamp(2.4rem,6.5vw,5.25rem)] leading-[0.94] font-extrabold tracking-[-0.04em] text-white uppercase">
              THE CLOCK IS
              <br className="sm:hidden" /> TICKING
              <span className="text-[#C6FF62]">.</span>
            </h2>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <EditorialStarburst
              className="h-14 w-14"
              fill="#C6FF62"
              stroke="#171717"
            />
          </div>
        </div>

        {/* 4 Monumental Countdown Blocks */}
        <div className="relative z-10 mt-10 sm:mt-12">
          {time === null ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {["DAYS", "HOURS", "MINUTES", "SECONDS"].map((unit) => (
                <div
                  key={unit}
                  className="flex h-40 animate-pulse flex-col justify-between rounded-[26px] border border-white/20 bg-[#171717]/20 p-6 sm:h-52"
                >
                  <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#C6FF62]">
                    {unit}
                  </span>
                  <div className="h-14 w-24 rounded-xl bg-white/15" />
                  <div className="h-1.5 w-10 rounded-full bg-[#C6FF62]/50" />
                </div>
              ))}
            </div>
          ) : time.isPassed ? (
            <div className="rounded-[28px] border-2 border-[#C6FF62] bg-[#171717] p-8 text-center sm:p-10">
              <span className="inline-block rounded-full bg-[#C6FF62] px-3.5 py-1 font-mono text-xs font-bold text-[#171717] uppercase">
                Deadline Passed
              </span>
              <p className="font-display mt-4 text-3xl font-extrabold text-white sm:text-5xl">
                DECEMBER 20 HAS PASSED.
              </p>
              <p className="mt-2 text-sm text-white/75 sm:text-base">
                {time.overdueDays} {time.overdueDays === 1 ? "day" : "days"}{" "}
                overdue. Officially out of excuses!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              <CountdownUnit value={time.days} label="DAYS" />
              <CountdownUnit value={time.hours} label="HOURS" />
              <CountdownUnit value={time.minutes} label="MINUTES" />
              <CountdownUnit value={time.seconds} label="SECONDS" highlight />
            </div>
          )}
        </div>

        {/* Bottom Playful Message */}
        <div className="relative z-10 mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center">
          <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
            No more excuses. Time to settle up.{" "}
            <span role="img" aria-label="flying money">
              💸
            </span>
          </p>
          <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white/90">
            LOCAL TIME • {timezone || "SYNCING"}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
