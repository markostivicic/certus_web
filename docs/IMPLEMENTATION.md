# CERTUS PROJEKT — Implementacija

## Faza 1: Setup projekta ✅
- [x] Kreiran Next.js 16 projekt (TypeScript, Tailwind CSS v4, App Router)
- [x] Instalirani dependencies (framer-motion, lucide-react, next-themes)
- [x] Inicijaliziran shadcn/ui s komponentama (button, input, textarea, card, select)
- [x] Definirana Tailwind tema (Certus boje, Inter font)
- [x] Kreirana folder struktura (sections/, layout/, shared/)
- [x] Build verificiran — uspješno kompajlira

## Faza 2: Layout & Navigation ✅
- [x] Navbar komponenta (desktop + mobile)
- [x] Footer komponenta
- [x] Layout wrapper s animacijama
- [x] Smooth scroll implementacija

## Faza 3: Hero & Statistike ✅
- [x] Hero sekcija s animiranim textom
- [x] AnimatedGroup komponenta (integrirano u Hero putem motion variants)
- [x] Counter animacija komponenta
- [x] Statistike sekcija

## Faza 4: Usluge & O nama ✅
- [x] Bento grid usluga
- [x] Service card komponenta
- [x] O nama sekcija
- [x] Proces rada timeline

## Faza 5: Kontakt ✅
- [x] Kontakt forma
- [x] Kontakt info kartica
- [x] Google Maps embed

## Faza 7: UI/UX Redesign & Logo Integracija ✅
- [x] Logo integriran u navbar, hero i footer
- [x] Paleta boja usklađena sa logom (zeleni spektar)
- [x] InteractiveDots canvas komponenta — interaktivni zeleni dot grid
- [x] Hero sekcija redizajnirana s canvas pozadinom i logo prikazom
- [x] CSS varijable migrirane na zelenu tematiku (oklch hue 145)
- [x] Build verificiran — uspješno kompajlira

## Faza 11: UI popravci & čišćenje ✅
- [x] EnergyRating — uklonjen "Vaš objekt" pointer
- [x] Services grid — uniformni 3-col layout bez row-span
- [x] About stat kartice — poravnane bez offseta
- [x] Testimonials sekcija uklonjena
- [x] Footer logo — mix-blend-multiply za transparentnost
- [x] Build verificiran — uspješno kompajlira

## Faza 12: AI čitljivost ✅
- [x] llms.txt — AI-readable opis stranice prema llms.txt standardu
- [x] llms-full.txt — potpuni sadržaj stranice za LLM modele
- [x] robots.txt — standardni robots.txt
- [x] sitemap.ts — dinamički sitemap.xml
- [x] Meta link za llms.txt u layout.tsx
- [x] aria-label atributi na svim sekcijama
- [x] Build verificiran — uspješno kompajlira

## Faza 10: Interaktivnost & Vizualni redizajn ✅
- [x] Hydration error popravljen (suppressHydrationWarning na body)
- [x] EnergyRating komponenta kreirana — EU energetski razredi s animacijom
- [x] Hero sekcija — two-column layout s energetskom vizualizacijom
- [x] Stats mobile grid popravljen (1 kolona na mobile)
- [x] Testimonials sekcija vraćena na stranicu
- [x] Build verificiran — uspješno kompajlira

## Faza 9: Cleanup Google Reviews & Logo ✅
- [x] Logo prebačen iz SVG u PNG format
- [x] Logo visual uklonjen iz hero sekcije
- [x] Google ocjena uklonjena iz stats, hero, about sekcija
- [x] aggregateRating uklonjen iz Schema.org
- [x] Build verificiran — uspješno kompajlira

## Faza 8: Logo & Cleanup ✅
- [x] Logo prebačen iz WebP u SVG format (certus_logo.svg)
- [x] Testimonials sekcija uklonjena sa stranice
- [x] Build verificiran — uspješno kompajlira

## Faza 6: Polish & Deploy ✅
- [x] Responsive testiranje
- [x] Animacije fine-tuning
- [x] SEO meta tags
- [x] Schema.org markup
- [x] Performance optimizacija
- [ ] Deploy na Vercel
