"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const ratings = [
  { label: "A+", width: "30%", color: "#006837", description: "Iznimno učinkovit" },
  { label: "A", width: "36%", color: "#1b5e20", description: "Vrlo učinkovit" },
  { label: "B", width: "43%", color: "#2e7d32", description: "Učinkovit" },
  { label: "C", width: "50%", color: "#66bb6a", description: "Prosječan" },
  { label: "D", width: "58%", color: "#c0ca33", description: "Ispod prosjeka" },
  { label: "E", width: "66%", color: "#fdd835", description: "Slaba učinkovitost" },
  { label: "F", width: "74%", color: "#fb8c00", description: "Vrlo slaba" },
  { label: "G", width: "82%", color: "#e53935", description: "Najslabija" },
];

export function EnergyRating({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={`relative ${className}`}>
      {/* Glow behind card */}
      <div className="absolute -inset-6 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent rounded-[2rem] blur-2xl" />

      {/* Card */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8, type: "spring", bounce: 0.3 }}
        className="relative bg-card/90 backdrop-blur-md rounded-2xl border border-border/60 p-5 sm:p-6 shadow-2xl shadow-primary/10"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border/50">
          <div className="flex items-center justify-center size-10 rounded-xl bg-accent/10">
            <svg
              viewBox="0 0 24 24"
              className="size-5 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Energetski certifikat</p>
            <p className="text-xs text-muted-foreground">Razred učinkovitosti</p>
          </div>
        </div>

        {/* Rating bars */}
        <div className="space-y-1.5">
          {ratings.map((rating, i) => (
            <div key={rating.label} className="flex items-center gap-2">
              <motion.div
                initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  delay: 0.9 + i * 0.07,
                  duration: 0.4,
                  ease: "easeOut",
                }}
                style={{ originX: 0, width: rating.width }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(i)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => setHoveredIndex(hoveredIndex === i ? null : i)}
                onTouchStart={() => setHoveredIndex(i)}
                role="button"
                tabIndex={0}
                aria-label={`Energetski razred ${rating.label}: ${rating.description}`}
                className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-r-md"
              >
                <div
                  className="h-7 sm:h-8 rounded-r-md flex items-center justify-end pr-2.5 transition-all duration-200"
                  style={{
                    backgroundColor: rating.color,
                    filter: hoveredIndex === i ? "brightness(1.15)" : "brightness(1)",
                    transform: hoveredIndex === i ? "scaleY(1.12)" : "scaleY(1)",
                  }}
                >
                  <span className="text-white text-xs sm:text-sm font-bold drop-shadow-sm">
                    {rating.label}
                  </span>
                </div>
              </motion.div>

              {/* Hover tooltip */}
              {hoveredIndex === i && (
                <motion.span
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[11px] text-muted-foreground whitespace-nowrap"
                >
                  {rating.description}
                </motion.span>
              )}
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-4 pt-3 border-t border-border/50">
          <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
            Prema Pravilniku o energetskom pregledu zgrade
            <br />i energetskom certificiranju
          </p>
        </div>
      </motion.div>
    </div>
  );
}
