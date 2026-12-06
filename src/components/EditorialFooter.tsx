"use client";

import { ArrowUp, GraduationCap } from "lucide-react";

export function EditorialFooter() {
  return (
    <footer className="mt-12 border-t border-[#171717]/12 bg-[#F8F7F4]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:py-16">
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight text-[#171717] sm:text-2xl">
            YUG PAISA KAHILE DINXAS?{" "}
            <span role="img" aria-label="flying money">
              💸
            </span>
          </p>
          <p className="mt-2 text-sm font-medium text-[#171717]/65">
            Designed with patience. Powered by pending payments.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#C6FF62]/70 px-3.5 py-1.5 text-xs font-bold text-[#171717]">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#8057FF]" />
            <span>Learned from NSM Academy (Nepal Science Meme)</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#EAE2FF] px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#171717]">
            <span className="h-2 w-2 rounded-full bg-[#8057FF]" />
            <span>Deadline: December 20, 2026</span>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-[#171717] text-[#C6FF62] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#8057FF] hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
