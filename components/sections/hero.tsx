"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InteractiveDots } from "@/components/shared/interactive-dots";
import { EnergyRating } from "@/components/shared/energy-rating";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const blurSlide = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, bounce: 0.3, duration: 1.2 },
  },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  };

  return (
    <section id="pocetna" aria-label="Početna — CERTUS PROJEKT d.o.o., strojarski inženjer iz Požege" className="relative overflow-hidden min-h-[80svh] lg:min-h-[90svh] flex items-center">
      {/* Interactive dot canvas */}
      <InteractiveDots className="opacity-60" />

      {/* Gradient overlay to fade dots */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_30%_50%,transparent_20%,var(--background)_70%)]" />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-transparent via-transparent to-background" />

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-28 sm:pb-32 w-full">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={prefersReducedMotion ? undefined : container}
            initial={prefersReducedMotion ? undefined : "hidden"}
            animate={prefersReducedMotion ? undefined : "visible"}
          >
            {/* Badge */}
            <motion.div variants={blurSlide}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent border border-accent/20">
                <Building2 className="size-3.5" />
                Strojarski inženjer • Požega
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={blurSlide}
              className="mt-6 text-[2rem] leading-[1.1] sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground"
            >
              Vaš partner za energetsku{" "}
              <span className="text-accent">učinkovitost</span> i strojarske
              projekte
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={blurSlide}
              className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              Izrađujemo energetske certifikate i strojarske projekte za
              grijanje, hlađenje, ventilaciju i plinske instalacije. Pouzdano,
              stručno i u skladu s propisima.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={blurSlide} className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-7 text-base cursor-pointer shadow-lg shadow-accent/20"
                  onClick={() => handleScroll("kontakt")}
                >
                  Zatražite ponudu
                  <ArrowRight className="size-4 ml-1.5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 px-7 text-base cursor-pointer"
                  onClick={() => handleScroll("usluge")}
                >
                  Naše usluge
                </Button>
              </motion.div>
            </motion.div>

            {/* Contact mini */}
            <motion.div
              variants={blurSlide}
              className="mt-8 flex flex-wrap gap-4 text-sm text-muted-foreground"
            >
              <a
                href="tel:+38598631157"
                className="inline-flex items-center gap-1.5 min-h-[40px] py-1 hover:text-accent transition-colors"
                aria-label="Nazovite nas: 098 631 157"
              >
                <Phone className="size-4" />
                098 631 157
              </a>
              <a
                href="mailto:certusprojektdoo@gmail.com"
                className="inline-flex items-center gap-1.5 min-h-[40px] py-1 hover:text-accent transition-colors break-all"
                aria-label="Pošaljite email"
              >
                <Mail className="size-4" />
                certusprojektdoo@gmail.com
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Energy rating visualization */}
          <div className="flex justify-center lg:justify-end">
            <EnergyRating className="w-full max-w-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
