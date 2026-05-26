import { Phone, MapPin, Clock, Mail } from "lucide-react";
import Image from "next/image";

const footerLinks = [
  { label: "Početna", href: "#pocetna" },
  { label: "Usluge", href: "#usluge" },
  { label: "O nama", href: "#o-nama" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Footer() {
  return (
    <footer className="border-t bg-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & opis */}
          <div className="lg:col-span-1">
            <Image
              src="/images/certus_logo.png"
              alt="CERTUS PROJEKT d.o.o."
              width={140}
              height={38}
              className="h-9 w-auto mix-blend-multiply dark:brightness-110 dark:contrast-90"
            />
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Strojarski inženjer iz Požege. Energetski certifikati, strojarski
              projekti i energetska obnova zgrada.
            </p>
          </div>

          {/* Navigacija */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Navigacija
            </h3>
            <ul className="space-y-1">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[40px] py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt info */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Kontakt
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 mt-0.5 shrink-0 text-accent" />
                Svetog Roka 54, 34000 Požega
              </li>
              <li>
                <a
                  href="tel:+38598631157"
                  className="flex items-center gap-2 min-h-[40px] py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Nazovite nas: 098 631 157"
                >
                  <Phone className="size-4 shrink-0 text-accent" />
                  098 631 157
                </a>
              </li>
              <li>
                <a
                  href="mailto:certusprojektdoo@gmail.com"
                  className="flex items-center gap-2 min-h-[40px] py-2 text-sm text-muted-foreground hover:text-foreground transition-colors break-all"
                  aria-label="Pošaljite email"
                >
                  <Mail className="size-4 shrink-0 text-accent" />
                  certusprojektdoo@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Radno vrijeme */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Radno vrijeme
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 shrink-0 text-accent" />
                Pon — Pet: 08:00 – 16:00
              </li>
              <li className="text-sm text-muted-foreground pl-6">
                Sub — Ned: Zatvoreno
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CERTUS PROJEKT d.o.o. Sva prava
            pridržana.
          </p>

        </div>
      </div>
    </footer>
  );
}
