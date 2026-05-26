"use client";

import { MapPin, Phone, Clock, Mail, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeader } from "@/components/shared/section-header";

const workingHours = [
  { day: "Ponedjeljak – Petak", hours: "08:00 – 16:00" },
  { day: "Subota – Nedjelja", hours: "Zatvoreno" },
];

export function Contact() {
  return (
    <section id="kontakt" aria-label="Kontakt — telefon, email, adresa, radno vrijeme" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            badge="Kontakt"
            title="Kontaktirajte nas"
            description="Imate pitanje ili trebate ponudu? Nazovite nas — tu smo za vas."
          />
        </ScrollReveal>

        {/* Call Now CTA Card */}
        <ScrollReveal>
          <div className="max-w-2xl mx-auto mb-16">
            <motion.a
              href="tel:+38598631157"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-10 text-center transition-shadow hover:shadow-xl hover:shadow-accent/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/40 focus-visible:border-accent/40"
            >
              <div className="flex items-center justify-center size-16 rounded-full bg-accent/10">
                <PhoneCall className="size-8 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  Nazovite nas odmah
                </p>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tabular-nums">
                  098 631 157
                </span>
              </div>
              <span className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-semibold text-accent-foreground">
                <Phone className="size-5" />
                Pozovite sada
              </span>
            </motion.a>
          </div>
        </ScrollReveal>

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Address */}
          <ScrollReveal className="flex">
            <div className="flex flex-col items-center text-center gap-3 rounded-2xl border border-border bg-card p-6 w-full">
              <div className="flex items-center justify-center size-12 rounded-xl bg-accent/10">
                <MapPin className="size-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Adresa</h3>
                <p className="mt-1 text-muted-foreground">
                  Svetog Roka 54, 34000 Požega
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Email */}
          <ScrollReveal delay={0.1} className="flex">
            <div className="flex flex-col items-center text-center gap-3 rounded-2xl border border-border bg-card p-6 w-full">
              <div className="flex items-center justify-center size-12 rounded-xl bg-accent/10">
                <Mail className="size-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <a
                  href="mailto:certusprojektdoo@gmail.com"
                  className="mt-1 block text-muted-foreground hover:text-accent transition-colors"
                >
                  certusprojektdoo@gmail.com
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Working hours */}
          <ScrollReveal delay={0.2} className="flex">
            <div className="flex flex-col items-center text-center gap-3 rounded-2xl border border-border bg-card p-6 w-full">
              <div className="flex items-center justify-center size-12 rounded-xl bg-accent/10">
                <Clock className="size-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Radno vrijeme</h3>
                <div className="mt-1 space-y-1">
                  {workingHours.map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between gap-4 text-muted-foreground"
                    >
                      <span>{item.day}</span>
                      <span className="font-medium text-foreground">
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Google Maps embed */}
        <ScrollReveal delay={0.3}>
          <div className="mt-10 rounded-2xl overflow-hidden border border-border h-[260px] sm:h-[300px] md:h-[360px]">
            <iframe
              title="Lokacija CERTUS PROJEKT d.o.o."
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2806.5!2d17.6855!3d45.3375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSvetog+Roka+54%2C+34000+Po%C5%BEega!5e0!3m2!1shr!2shr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
