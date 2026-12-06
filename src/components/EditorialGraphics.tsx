"use client";

import { motion } from "framer-motion";

export function BrandMoneyLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="14" fill="#171717" />
      <circle cx="22" cy="22" r="14" fill="#C6FF62" />
      <circle
        cx="22"
        cy="22"
        r="10.5"
        stroke="#171717"
        strokeWidth="1.75"
        strokeDasharray="3 2.5"
      />
      <text
        x="22"
        y="26.5"
        textAnchor="middle"
        fill="#171717"
        fontSize="13"
        fontWeight="800"
        fontFamily="var(--font-display), sans-serif"
      >
        ₹
      </text>
      <circle cx="35.5" cy="9.5" r="4" fill="#8057FF" />
    </svg>
  );
}

export function FloatingCoinIllustration({
  variant = "lime",
  className = "",
}: {
  variant?: "lime" | "purple" | "lavender";
  className?: string;
}) {
  const palette = {
    lime: { outer: "#C6FF62", inner: "#171717", text: "#C6FF62", ring: "#171717" },
    purple: { outer: "#8057FF", inner: "#EAE2FF", text: "#171717", ring: "#171717" },
    lavender: { outer: "#EAE2FF", inner: "#8057FF", text: "#FFFFFF", ring: "#171717" },
  }[variant];

  return (
    <motion.svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ y: [0, -10, 0], rotate: [-4, 5, -4] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Offset comic shadow */}
      <circle cx="59" cy="60" r="42" fill="#171717" opacity="0.14" />
      {/* Outer coin body */}
      <circle
        cx="54"
        cy="54"
        r="42"
        fill={palette.outer}
        stroke={palette.ring}
        strokeWidth="2.5"
      />
      {/* Inner recessed coin face */}
      <circle
        cx="54"
        cy="54"
        r="31"
        fill={palette.inner}
        stroke={palette.ring}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      {/* Rupee / Money glyph */}
      <text
        x="54"
        y="64"
        textAnchor="middle"
        fill={palette.text}
        fontSize="30"
        fontWeight="800"
        fontFamily="var(--font-display), sans-serif"
      >
        Rs
      </text>
      {/* Sparkle star */}
      <path
        d="M94 16L96.5 22.5L103 25L96.5 27.5L94 34L91.5 27.5L85 25L91.5 22.5L94 16Z"
        fill="#171717"
      />
    </motion.svg>
  );
}

export function PlayfulCurvedArrow({
  className = "w-24 h-16",
  stroke = "#8057FF",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 132 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 14C34 6 66 12 72 34C76 48 61 56 54 45C48 36 60 22 84 30C102 36 112 52 117 69"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M104 61L117.5 70.5L125 56"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EditorialStarburst({
  className = "h-12 w-12",
  fill = "#C6FF62",
  stroke = "#171717",
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      aria-hidden="true"
    >
      <path
        d="M32 3L37.8 18.4L52.5 11.5L45.6 26.2L61 32L45.6 37.8L52.5 52.5L37.8 45.6L32 61L26.2 45.6L11.5 52.5L18.4 37.8L3 32L18.4 26.2L11.5 11.5L26.2 18.4L32 3Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function CardAbstractArt({
  variant,
}: {
  variant: "lavender" | "lime" | "ink" | "purple";
}) {
  if (variant === "lavender") {
    return (
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-6 -right-8 h-48 w-64 opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3"
        aria-hidden="true"
      >
        <circle cx="195" cy="58" r="68" fill="#8057FF" opacity="0.22" />
        <circle cx="215" cy="95" r="44" fill="#C6FF62" opacity="0.85" />
        <path
          d="M126 30C156 12 204 28 228 66"
          stroke="#171717"
          strokeWidth="2.2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <rect
          x="148"
          y="78"
          width="36"
          height="36"
          rx="10"
          transform="rotate(-14 148 78)"
          fill="#8057FF"
        />
      </svg>
    );
  }

  if (variant === "lime") {
    return (
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-6 -right-6 h-48 w-64 opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
        aria-hidden="true"
      >
        <circle
          cx="205"
          cy="56"
          r="66"
          stroke="#171717"
          strokeWidth="2.2"
          opacity="0.22"
        />
        <circle
          cx="205"
          cy="56"
          r="46"
          stroke="#171717"
          strokeWidth="2.2"
          opacity="0.35"
        />
        <circle cx="205" cy="56" r="26" fill="#8057FF" />
        <path
          d="M124 88L150 62L168 80L194 54"
          stroke="#171717"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="144" cy="112" r="14" fill="#EAE2FF" stroke="#171717" strokeWidth="2" />
      </svg>
    );
  }

  if (variant === "purple") {
    return (
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-6 -right-6 h-48 w-64 opacity-95 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
        aria-hidden="true"
      >
        <circle cx="204" cy="64" r="58" fill="#C6FF62" opacity="0.22" />
        <rect
          x="164"
          y="30"
          width="66"
          height="66"
          rx="18"
          transform="rotate(16 164 30)"
          stroke="#C6FF62"
          strokeWidth="2.5"
        />
        <circle cx="192" cy="70" r="18" fill="#C6FF62" />
        <path
          d="M126 52C142 36 164 38 176 52"
          stroke="#EAE2FF"
          strokeWidth="2.4"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
        <circle cx="144" cy="96" r="9" fill="#EAE2FF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute -top-6 -right-6 h-48 w-64 opacity-95 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2"
      aria-hidden="true"
    >
      <ellipse
        cx="198"
        cy="68"
        rx="68"
        ry="34"
        transform="rotate(-22 198 68)"
        stroke="#C6FF62"
        strokeWidth="2.2"
      />
      <ellipse
        cx="198"
        cy="68"
        rx="68"
        ry="34"
        transform="rotate(24 198 68)"
        stroke="#8057FF"
        strokeWidth="2.2"
      />
      <circle cx="198" cy="68" r="20" fill="#C6FF62" />
      <circle cx="144" cy="40" r="8" fill="#EAE2FF" />
    </svg>
  );
}
