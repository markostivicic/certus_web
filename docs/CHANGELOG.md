# CERTUS PROJEKT — Changelog

## [1.2.0] - 2026-04-12

### Added
- `public/llms.txt` — AI-readable opis stranice prema llms.txt standardu
- `public/llms-full.txt` — potpuni sadržaj stranice u markdown formatu za LLM modele
- `public/robots.txt` — robots.txt s referencom na sitemap
- `app/sitemap.ts` — dinamički generirani sitemap.xml
- `<link rel="alternate" href="/llms.txt">` meta tag u layout.tsx
- `aria-label` atributi na svim sekcijama (hero, stats, services, about, process, contact)

## [1.1.0] - 2026-04-12

### Fixed
- Logo u footeru više nema vidljivu bijelu pozadinu (dodano `mix-blend-multiply`)
- Services grid poravnat — sve kartice jednake veličine u uniformnom 3-col gridu (maknuta bento row-span logika)
- About sekcija stat kartice poravnate — uklonjeno `mt-8` offset na drugoj kartici, treća kartica sada `col-span-2`

### Changed
- EnergyRating — uklonjen "Vaš objekt" pointer s animacijom, ostali samo hover tooltipovi na svim trakama

### Removed
- Testimonials (recenzije) sekcija ponovo uklonjena sa stranice

## [1.0.0] - 2026-04-12

### Fixed
- Hydration error na body tagu — dodano `suppressHydrationWarning` (uzrokovano Grammarly ekstenzijom)

### Added
- EnergyRating komponenta — interaktivni prikaz energetskih razreda (A+ do G) s animiranim trakama, hover efektima i pointerom
- Hero sekcija sada koristi two-column layout: tekst lijevo, energetski certifikat vizualizacija desno
- Testimonials sekcija vraćena na stranicu (između Process i Contact)

### Changed
- Hero layout prebačen iz single-column u responsive grid (lg:grid-cols-2)
- Stats grid popravljen za mobile — sada 1 kolona na malim ekranima, 3 na sm+ (grid-cols-1 sm:grid-cols-3)
- CTA gumbi u hero sekciji dobili veći padding (h-12, px-7) i shadow efekt

## [0.9.0] - 2026-04-12

### Changed
- Logo format promijenjen iz SVG u PNG (certus_logo.svg → certus_logo.png) u navbar i footer
- Stats sekcija smanjena na 3 kartice (grid-cols-3)
- About sekcija smanjena na 3 stat kartice

### Removed
- Logo visual uklonjen iz hero sekcije (desna strana s logom, floating karticama)
- Google ocjena (5.0) uklonjena iz stats, hero i about sekcija
- aggregateRating uklonjen iz Schema.org JSON-LD

## [0.8.0] - 2026-04-12

### Changed
- Logo format promijenjen iz WebP u SVG (certus-logo.webp → certus_logo.svg) u navbar, hero i footer komponentama

### Removed
- Testimonials (recenzije) sekcija uklonjena sa stranice

## [0.7.0] - 2026-04-12

### Added
- Interaktivni dot canvas (InteractiveDots komponenta) — zelene točke reagiraju na pokrete miša, boje derivirane iz logo palete (forest green → lime)
- Certus Projekt logo integriran u navbar, hero i footer kao Next.js Image komponenta s WebP formatom
- Logo datoteka kopirana u public/images/certus-logo.webp

### Changed
- Kompletna paleta boja promijenjena iz navy/teal u zelenu tematiku koja se uklapa u logo (forest green #1b5e20, green #2e7d32, lime #c0ca33)
- Light mode: oklch varijable prebačene na hue 145 (zeleni spektar) umjesto 264 (plavi)
- Dark mode: oklch varijable usklađene sa zelenom paletom
- Hero sekcija: dodan InteractiveDots canvas pozadina, logo prikazan na desnoj strani s ambient glow efektom, floating stat kartice, SVG ikone umjesto emojija
- Navbar: text logo zamijenjen Image komponentom s certus-logo.webp (h-9, responsive)
- Footer: text logo zamijenjen Image komponentom s certus-logo.webp
- CSS custom properties: --color-navy/teal zamijenjeni s --color-forest/green/lime tokenima

## [0.6.0] - 2026-04-12

### Added
- Testimonials sekcija: puna implementacija s Google ocjenom 5.0, zvjezdicama, recenzijskom karticom (Filip Štivičić), avatar inicijal, CTA "Ostavite recenziju na Google-u" s ExternalLink ikonom
- Schema.org LocalBusiness JSON-LD strukturirani podaci: naziv, adresa, telefon, email, geo koordinate, radno vrijeme, agregatna ocjena, katalog usluga (8 usluga), areaServed
- SEO meta tags: metadataBase, canonical URL, robots direktive, Twitter card, geo meta tagovi (HR-11, Požega, koordinate), proširene keywords (13 termova), creator/publisher
- Open Graph poboljšanja: url, siteName, title template za podstranice
- Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy
- Font cache headers (immutable, 1 year)
- prefers-reduced-motion podrška: CSS @media upit za eliminaciju animacija, Framer Motion useReducedMotion hook u Hero i ScrollReveal komponentama

### Changed
- next.config.ts: poweredByHeader: false, compress: true, image formats (AVIF, WebP), custom security/cache headers
- Hero sekcija: koristi useReducedMotion za uvjetne animacije
- ScrollReveal: koristi useReducedMotion za preskakanje spring animacija
- Services bento grid: featured kartice koriste h-full propagaciju za konzistentan layout

## [0.5.0] - 2026-04-12

### Added
- Kontakt sekcija: dvostupčani layout (info + forma), ScrollReveal animacije s delay staggerom
- Kontakt info: adresa, telefon (klikabilan tel: link), email (klikabilan mailto: link), radno vrijeme tablica, Google Maps embed iframe (lazy-loaded)
- Kontakt forma: ime, email, telefon, vrsta usluge (native select s 8 opcija), poruka (textarea), submit button s loading stateom (Loader2 spinner)
- Success state nakon slanja: animirana potvrda s ikonom, porukom i "Pošaljite novu poruku" button za reset
- CTA button s Framer Motion hover (scale 1.02) i tap (scale 0.98) animacijom

## [0.4.0] - 2026-04-12

### Added
- Services sekcija: bento grid layout (3 stupca) s 8 usluga, 2 featured kartice (row-span-2), Lucide ikone, hover animacije (y:-8, scale 1.02, shadow-xl, accent border), gradient overlay na hover
- ServiceCard komponenta: reusable kartica s ikonom, naslovom, opisom i hover efektima putem Framer Motion spring animacije
- About sekcija: dvostupčani layout (tekst + vizualni element), badge, 3 paragrafa o firmi, lista prednosti s ikonama (4 stavke u 2x2 gridu), desna strana s 4 stat kartice u staggered grid rasporedu
- Process timeline sekcija: horizontalni timeline na desktopu (4 koraka s connecting linijom), vertikalni timeline na mobilnom, svaki korak ima krug s ikonom, broj, naslov i opis
- Sve sekcije koriste ScrollReveal za stagger scroll animacije i SectionHeader za konzistentan stil

## [0.3.0] - 2026-04-12

### Added
- Hero sekcija: animirani tekst s blur-slide Framer Motion efektom, badge, dva CTA buttona, kontakt info mini, desna strana s animiranim floating karticama i ilustracijom
- AnimatedCounter: prava spring animacija od 0 do ciljane vrijednosti koristeći useInView + useSpring, podržava decimale i sufiks
- Stats sekcija: 4 kartice (15+ godina, 500+ certifikata, 100+ projekata, 5.0 ocjena) s animiranim brojevima, hover efektima i stagger scroll reveal animacijom
- Background dekoracije na Hero sekciji (gradient overlay, blur krugovi)
- Floating kartice na Hero desnoj strani s beskonačnim y-axis animacijama

## [0.2.0] - 2026-04-12

### Added
- Navbar: sticky header s backdrop-blur na scroll, desktop navigacija, mobilni hamburger menu s Framer Motion animacijom
- Footer: 4-stupčani grid (logo/opis, navigacija, kontakt info, radno vrijeme) + bottom bar
- PageTransition wrapper s fade-in animacijom na učitavanje stranice
- Smooth scroll navigacija između sekcija (scroll-smooth + scrollIntoView)
- Body scroll lock kada je mobilni izbornik otvoren

## [0.1.0] - 2026-04-12

### Added
- Inicijaliziran Next.js 16 projekt s TypeScript, Tailwind CSS v4, App Router
- Instalirani dependencies: framer-motion, lucide-react, next-themes
- Inicijaliziran shadcn/ui (button, input, textarea, card, select komponente)
- Definirana Certus Projekt tema: Deep Navy Blue primary (#1e3a5f), Teal accent (#0891b2)
- Inter font kao primarni, scroll-smooth na html
- ThemeProvider za dark/light mode podršku
- Kreirana kompletna folder struktura (sections, layout, shared komponente)
- Placeholder komponente za sve sekcije: Hero, Stats, Services, About, Process, Testimonials, Contact
- Navbar i Footer layout komponente
- ScrollReveal, SectionHeader, AnimatedCounter shared komponente
- Glavna stranica (page.tsx) sastavljena od svih sekcija
- SEO metadata na hrvatskom jeziku s Open Graph tagovima
