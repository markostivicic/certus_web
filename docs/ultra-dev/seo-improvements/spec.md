# SEO Overhaul — Structured Data, Semantic HTML & Local Optimization

## Goal

Maximize organic search visibility for CERTUS PROJEKT d.o.o. by upgrading structured data to precise Schema.org types, enforcing type-safe JSON-LD, improving semantic HTML and heading hierarchy, adding Croatian hreflang and long-tail keyword signals, and hardening security headers — all within the existing single-page Next.js 16 architecture.

## Scope

**In:**

- Upgrade `@type` from `LocalBusiness` to `ProfessionalService` in the primary JSON-LD block, retaining all existing properties and adding `sameAs` (Google Business Profile URL) and `knowsAbout` (expertise areas).
- Add `BreadcrumbList` schema mapping the four anchor sections: Početna → Usluge → O nama → Kontakt.
- Add `WebSite` schema with `SearchAction` (potentialAction) targeting the site URL for sitelinks searchbox eligibility.
- Add individual `Service` schema entries for each offering (energetski certifikati, strojarski projekti grijanja, hlađenja, ventilacije, plinskih instalacija, vodovoda i kanalizacije, toplinska zaštita, energetska obnova).
- Install `schema-dts@2.0.0` as a devDependency; type all JSON-LD objects with `WithContext<ProfessionalService>`, `WithContext<FAQPage>`, `WithContext<BreadcrumbList>`, `WithContext<WebSite>`.
- Sanitize all `JSON.stringify(jsonLd)` calls with `.replace(/</g, '\\u003c')` to prevent XSS via structured data injection.
- Extract all schema definitions into `lib/schemas.ts` — layout.tsx imports and renders them.
- Add `<link rel="alternate" hreflang="hr" href="https://certusprojekt.hr" />` self-referencing tag in `<head>`.
- Audit and fix heading hierarchy across all section components: exactly one `<h1>` in Hero, `<h2>` for each section title, `<h3>` for subsection items.
- Enrich `description` and `keywords` metadata with long-tail Croatian terms: "energetski certifikat Požega cijena", "strojarski projekt grijanja Slavonija", "energetska obnova zgrada Požega".
- Audit all `<Image>` and `<img>` alt attributes across section components; replace empty or generic alt text with descriptive Croatian-language alternatives.
- Add `Content-Security-Policy-Report-Only` header in `next.config.ts` with a policy that allows current resource origins (self, Google Fonts, Vercel Analytics).
- Add `<link rel="preconnect">` hints for `fonts.googleapis.com`, `fonts.gstatic.com`, and `vitals.vercel-insights.com`.
- Update `app/sitemap.ts` to include image entries for visual content discovery by crawlers.

**Out:**

- Multi-page routing or new page routes (site stays single-page with anchors).
- Google Business Profile creation or modification (already claimed and verified).
- Off-site SEO: directory registrations, backlink outreach, social media.
- Paid advertising or Google Ads configuration.
- English or other language translations; site remains Croatian-only.
- Runtime JavaScript changes to user-facing interactivity.

## Acceptance criteria

- [ ] Primary JSON-LD block uses `@type: "ProfessionalService"` and passes Google Rich Results Test validation.
- [ ] `BreadcrumbList` JSON-LD renders four items (Početna, Usluge, O nama, Kontakt) with correct anchor URLs and passes schema validation.
- [ ] `WebSite` JSON-LD includes `potentialAction` with `SearchAction` targeting `https://certusprojekt.hr`.
- [ ] All JSON-LD objects in `lib/schemas.ts` are typed with `schema-dts` `WithContext<T>` — TypeScript compilation succeeds with no type errors.
- [ ] Every `JSON.stringify` call for JSON-LD output includes the `</` sanitization replace.
- [ ] `sameAs` property on ProfessionalService contains the Google Business Profile URL.
- [ ] `<link rel="alternate" hreflang="hr">` tag present in rendered HTML `<head>`.
- [ ] Exactly one `<h1>` element on the page (in Hero section); all section components use `<h2>` for their title; subsections use `<h3>`.
- [ ] Metadata `keywords` array includes at least 3 new long-tail Croatian keyword phrases.
- [ ] All `<Image>` components across section files have non-empty, descriptive Croatian alt text.
- [ ] `next.config.ts` includes a `Content-Security-Policy-Report-Only` header covering self, Google Fonts origins, and Vercel Analytics.
- [ ] `<link rel="preconnect">` tags present for `fonts.googleapis.com`, `fonts.gstatic.com`.
- [ ] `app/sitemap.ts` exports image metadata for the homepage entry.
- [ ] `npm run build` completes with zero errors and zero TypeScript type failures.

## Architecture sketch

**New file — `lib/schemas.ts`:**
Centralized module exporting typed Schema.org objects. Each export is a `WithContext<T>` constant. Layout imports them and renders each as a separate `<script type="application/ld+json">` tag. This keeps layout.tsx clean and schemas independently testable.

Exports:
- `professionalServiceSchema` — replaces current `jsonLd` const in layout. Type: `ProfessionalService`. Includes `sameAs`, `knowsAbout`, existing `hasOfferCatalog`, address, geo, openingHours.
- `faqSchema` — replaces current `faqJsonLd` const. Type: `FAQPage`. Existing 4 questions, retyped.
- `breadcrumbSchema` — new. Type: `BreadcrumbList`. Four `ListItem` entries mapping to `https://certusprojekt.hr/#pocetna`, `#usluge`, `#o-nama`, `#kontakt`.
- `webSiteSchema` — new. Type: `WebSite`. Includes `potentialAction` with `SearchAction`, `url`, `name`.
- `serviceSchemas` — array of `Service` objects, one per offering from the existing `hasOfferCatalog`. Used for standalone Service rich results.

**Modified file — `app/layout.tsx`:**
- Remove inline `jsonLd` and `faqJsonLd` consts.
- Import all schemas from `lib/schemas.ts`.
- Render each as `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />`.
- Add hreflang `<link>` tag.
- Add preconnect `<link>` tags.
- Expand `keywords` array with long-tail terms.

**Modified file — `next.config.ts`:**
- Add `Content-Security-Policy-Report-Only` header to the `/(.*)`  source rule.

**Modified files — `components/sections/*.tsx`:**
- Heading hierarchy audit: ensure h1/h2/h3 correctness.
- Image alt text: replace empty or generic alts with descriptive Croatian text.
- Semantic aria-label improvements where needed.

**Modified file — `app/sitemap.ts`:**
- Add `images` array to the homepage sitemap entry.

**Data flow:**
```
lib/schemas.ts (typed constants)
  → app/layout.tsx (imports, serializes to <script> tags)
  → HTML <head> (crawled by Google, Bing, AI bots)
```

## Open questions

- Exact Google Business Profile URL needed for `sameAs` — must extract from GBP dashboard or search result. Placeholder will be used in schema until confirmed.
