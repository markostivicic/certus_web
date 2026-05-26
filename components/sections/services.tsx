"use client";

import {
  FileCheck,
  Flame,
  Snowflake,
  Wind,
  Fuel,
  Droplets,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import type { ReactNode } from "react";

interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  featured?: boolean;
}

const services: Service[] = [
  {
    icon: <FileCheck className="size-7" />,
    title: "Energetski certifikati",
    description:
      "Izrada energetskih certifikata za stambene i poslovne zgrade prema važećim propisima. Brza i pouzdana usluga.",
    featured: true,
  },
  {
    icon: <Flame className="size-7" />,
    title: "Strojarski projekti grijanja",
    description:
      "Projektiranje sustava grijanja prilagođenih vašim potrebama i energetskoj učinkovitosti objekta.",
  },
  {
    icon: <Snowflake className="size-7" />,
    title: "Strojarski projekti hlađenja",
    description:
      "Projektiranje suvremenih sustava hlađenja za optimalan komfor i uštedu energije.",
  },
  {
    icon: <Wind className="size-7" />,
    title: "Ventilacija",
    description:
      "Projekti ventilacijskih sustava za kvalitetu zraka u stambenim i poslovnim prostorima.",
  },
  {
    icon: <Fuel className="size-7" />,
    title: "Plinske instalacije",
    description:
      "Projektiranje plinskih instalacija u skladu s tehničkim propisima i sigurnosnim standardima.",
  },
  {
    icon: <Building2 className="size-7" />,
    title: "Energetska obnova",
    description:
      "Izrada kompletne dokumentacije za energetsku obnovu zgrada — od analize do projekta.",
    featured: true,
  },
  {
    icon: <Droplets className="size-7" />,
    title: "Vodovod i kanalizacija",
    description:
      "Projekti vodovodnih i kanalizacijskih sustava za stambene i poslovne objekte.",
  },
  {
    icon: <ShieldCheck className="size-7" />,
    title: "Toplinska zaštita",
    description:
      "Projekti racionalne uporabe energije i toplinske zaštite zgrada prema normativima.",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <ScrollReveal delay={index * 0.08}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`group relative h-full p-6 sm:p-8 rounded-2xl border border-border bg-card hover:border-accent/40 hover:shadow-xl transition-colors duration-300`}
      >
        {/* Icon */}
        <div className="inline-flex items-center justify-center size-14 rounded-xl bg-accent/10 text-accent mb-5 group-hover:scale-110 transition-transform duration-300">
          {service.icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-foreground mb-3">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">
          {service.description}
        </p>

        {/* Hover gradient overlay */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </motion.div>
    </ScrollReveal>
  );
}

export function Services() {
  return (
    <section id="usluge" aria-label="Usluge — energetski certifikati, strojarski projekti, ventilacija, plinske instalacije" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            badge="Usluge"
            title="Naše usluge"
            description="Kompletan spektar strojarskih i energetskih usluga za stambene i poslovne objekte"
          />
        </ScrollReveal>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
