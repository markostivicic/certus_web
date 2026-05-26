"use client";

import { MessageSquare, Search, PenTool, PackageCheck } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import type { ReactNode } from "react";

interface Step {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    icon: <MessageSquare className="size-6" />,
    title: "Konzultacija",
    description:
      "Upoznajemo vaše potrebe i zahtjeve. Analiziramo opseg projekta i definiramo ciljeve.",
  },
  {
    number: "02",
    icon: <Search className="size-6" />,
    title: "Analiza",
    description:
      "Detaljno proučavamo objekt i projektne uvjete. Prikupljamo sve potrebne podatke za kvalitetnu izradu.",
  },
  {
    number: "03",
    icon: <PenTool className="size-6" />,
    title: "Izrada",
    description:
      "Izrađujemo projekt ili certifikat prema važećim propisima i tehničkim normativima.",
  },
  {
    number: "04",
    icon: <PackageCheck className="size-6" />,
    title: "Isporuka",
    description:
      "Predajemo kompletnu dokumentaciju i osiguravamo da ste zadovoljni s rezultatom.",
  },
];

export function Process() {
  return (
    <section aria-label="Proces rada — konzultacija, analiza, izrada, isporuka" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            badge="Proces"
            title="Kako radimo"
            description="Od prvog kontakta do isporuke — transparentan i strukturiran pristup svakom projektu"
          />
        </ScrollReveal>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-border" />

          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.12}>
              <div className="relative text-center">
                {/* Step circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10 mx-auto flex items-center justify-center size-14 rounded-full bg-accent text-white mb-6 shadow-lg shadow-accent/25"
                >
                  {step.icon}
                </motion.div>

                {/* Number */}
                <span className="text-sm font-bold text-accent">{step.number}</span>

                {/* Title */}
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden space-y-0">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.1}>
              <div className="relative flex gap-6 pb-10 last:pb-0">
                {/* Vertical line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-7 top-14 bottom-0 w-0.5 bg-border" />
                )}

                {/* Step circle */}
                <div className="relative z-10 flex-shrink-0 flex items-center justify-center size-14 rounded-full bg-accent text-white shadow-lg shadow-accent/25">
                  {step.icon}
                </div>

                {/* Content */}
                <div className="pt-2">
                  <span className="text-sm font-bold text-accent">{step.number}</span>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
