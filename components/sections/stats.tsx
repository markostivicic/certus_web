"use client";

import { Calendar, FileCheck, FolderKanban } from "lucide-react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import type { ReactNode } from "react";

interface StatItem {
  icon: ReactNode;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}

const stats: StatItem[] = [
  {
    icon: <Calendar className="size-6 text-accent" />,
    value: 15,
    suffix: "+",
    label: "Godina iskustva",
  },
  {
    icon: <FileCheck className="size-6 text-accent" />,
    value: 500,
    suffix: "+",
    label: "Izrađenih certifikata",
  },
  {
    icon: <FolderKanban className="size-6 text-accent" />,
    value: 100,
    suffix: "+",
    label: "Projekata",
  },
];

export function Stats() {
  return (
    <section aria-label="Statistike — 15+ godina iskustva, 500+ certifikata, 100+ projekata" className="relative py-14 sm:py-20 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="group relative text-center p-5 sm:p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center size-12 rounded-xl bg-accent/10 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-foreground">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </p>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
