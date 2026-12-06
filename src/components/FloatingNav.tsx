"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BrandMoneyLogo } from "@/components/EditorialGraphics";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "payment-list", label: "Payment List", href: "#payment-list" },
  { id: "countdown", label: "Countdown", href: "#countdown" },
];

export function FloatingNav() {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 260;

      const sections = ["home", "countdown", "payment-list"]
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.offsetTop } : null;
        })
        .filter((s): s is { id: string; top: number } => Boolean(s))
        .sort((a, b) => a.top - b.top);

      let current = "home";
      for (const sec of sections) {
        if (scrollPos >= sec.top) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-3 sm:top-5 sm:px-6"
    >
      <nav
        aria-label="Main Navigation"
        className={`mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border bg-[#F8F7F4]/92 px-2.5 py-2 backdrop-blur-md transition-all duration-300 sm:px-3.5 ${
          scrolled
            ? "border-[#171717]/15 studio-shadow"
            : "border-[#171717]/10 shadow-sm"
        }`}
      >
        {/* Left: Custom Logo + Brand Title */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2 rounded-full py-0.5 pr-1 pl-0.5 transition hover:opacity-90 sm:gap-2.5 sm:pr-2"
        >
          <BrandMoneyLogo className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:rotate-12 sm:h-9 sm:w-9" />
          <span className="font-display hidden text-xs font-extrabold tracking-tight whitespace-nowrap text-[#171717] md:inline lg:text-sm">
            YUG PAISA KAHILE DINXAS?
          </span>
          <span className="font-display hidden text-xs font-extrabold tracking-tight whitespace-nowrap text-[#171717] sm:inline md:hidden">
            YUG PAISA?
          </span>
          <span className="font-display text-[11px] font-extrabold tracking-tight whitespace-nowrap text-[#171717] sm:hidden">
            YUG
          </span>
        </a>

        {/* Right: Rounded Navigation Pills */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-4 sm:py-2 sm:text-xs ${
                  isActive
                    ? "text-[#171717]"
                    : "text-[#171717]/65 hover:text-[#171717]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#C6FF62] ring-1 ring-[#171717]/15"
                  />
                )}
                <span className="whitespace-nowrap">{link.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}
