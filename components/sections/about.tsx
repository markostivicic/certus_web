"use client";

import { CheckCircle2, Award, Clock, Users, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const advantages = [
  { icon: <Award className="size-5 text-accent" />, text: "Ovlašteni inženjeri" },
  { icon: <Clock className="size-5 text-accent" />, text: "Brza izrada dokumentacije" },
  { icon: <Users className="size-5 text-accent" />, text: "Personalizirani pristup" },
  { icon: <Lightbulb className="size-5 text-accent" />, text: "Višegodišnje iskustvo" },
];

export function About() {
  return (
    <section id="o-nama" aria-label="O nama — CERTUS PROJEKT, pouzdanost i stručnost" className="py-20 sm:py-28 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <ScrollReveal>
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent border border-accent/20">
                O nama
              </span>

              <h2 className="mt-6 text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
                CERTUS PROJEKT — pouzdanost i stručnost
              </h2>

              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  CERTUS PROJEKT d.o.o. iz Požege pruža stručne usluge iz područja
                  strojarskog inženjerstva i energetskog certificiranja. S više od 15
                  godina iskustva, naš tim ovlaštenih inženjera posvećen je kvaliteti i
                  preciznosti u svakom projektu.
                </p>
                <p>
                  Specijalizirani smo za izradu energetskih certifikata, strojarskih
                  projekata grijanja, hlađenja, ventilacije, plinskih instalacija te
                  projekata vodovoda i kanalizacije. Svaki projekt izrađujemo u skladu s
                  važećim propisima i tehničkim normativima.
                </p>
                <p>
                  Naš cilj je pružiti klijentima pouzdanu i brzu uslugu uz
                  personalizirani pristup — jer svaki objekt zaslužuje pažljivo
                  projektirana rješenja.
                </p>
              </div>

              {/* Advantages list */}
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {advantages.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <div className="flex-shrink-0 flex items-center justify-center size-9 rounded-lg bg-accent/10">
                      {item.icon}
                    </div>
                    <span className="text-foreground font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Right: Visual element */}
          <ScrollReveal delay={0.2}>
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/10 via-primary/5 to-transparent rounded-3xl blur-2xl" />

              <div className="relative grid grid-cols-2 gap-4">
                {/* Stat cards */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="p-4 sm:p-6 rounded-2xl bg-card border border-border text-center"
                >
                  <p className="text-3xl font-bold text-accent">15+</p>
                  <p className="mt-1 text-sm text-muted-foreground">Godina iskustva</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="p-4 sm:p-6 rounded-2xl bg-card border border-border text-center"
                >
                  <p className="text-3xl font-bold text-accent">500+</p>
                  <p className="mt-1 text-sm text-muted-foreground">Certifikata</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="col-span-2 p-6 rounded-2xl bg-card border border-border text-center"
                >
                  <p className="text-3xl font-bold text-accent">100+</p>
                  <p className="mt-1 text-sm text-muted-foreground">Projekata</p>
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
