"use client";

import { Star, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";

interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

const reviews: Review[] = [
  {
    name: "Filip Štivičić",
    rating: 5,
    text: "Izuzetno profesionalna usluga. Energetski certifikat izrađen brzo i kvalitetno. Preporučujem svima koji trebaju stručne strojarske usluge u Požegi.",
    date: "2025",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-5 ${
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            badge="Recenzije"
            title="Što kažu naši klijenti"
            description="Zadovoljstvo klijenata naš je najveći uspjeh"
          />
        </ScrollReveal>

        {/* Overall rating */}
        <ScrollReveal>
          <div className="flex flex-col items-center mb-12">
            <p className="text-5xl sm:text-6xl font-bold text-foreground">5.0</p>
            <StarRating rating={5} />
            <p className="mt-2 text-sm text-muted-foreground">
              Google ocjena
            </p>
          </div>
        </ScrollReveal>

        {/* Review cards */}
        <div className="max-w-2xl mx-auto space-y-6">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {review.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {review.date}
                      </p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.2}>
          <div className="flex justify-center mt-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://g.page/r/certusprojekt/review",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <Star className="size-4 mr-1.5 text-yellow-500" />
                Ostavite recenziju na Google-u
                <ExternalLink className="size-3.5 ml-1.5" />
              </Button>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
