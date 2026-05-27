# Research: SEO Improvements for CERTUS PROJEKT

## Overview

CERTUS PROJEKT d.o.o. is a Croatian mechanical engineering company (Požega) with a single-page Next.js 16 site. The site already has metadata, LocalBusiness schema, FAQPage schema, OG image, robots.ts, sitemap.ts, and manifest.json. This research covers tools and strategies to take SEO to the next level: type-safe structured data, additional schema types, Croatian local SEO, and Core Web Vitals.

## Recommendations at a glance

| Item | Version | Role |
|------|---------|------|
| schema-dts | 2.0.0 | Type-safe Schema.org JSON-LD definitions |
| Next.js Metadata API | 16.2.x (built-in) | Hierarchical metadata, OG images, sitemap, robots |
| BreadcrumbList schema | Schema.org | Navigation path for rich snippets |
| ProfessionalService schema | Schema.org | Service-specific structured data (complement LocalBusiness) |
| Google Business Profile | — | Local pack visibility, reviews, map presence |
| Croatian business directories | — | NAP consistency, local backlinks |

## schema-dts

- **Version:** 2.0.0 (released 2026-03-23)
- **What it does:** TypeScript definitions for all Schema.org vocabulary in JSON-LD format. Discriminated unions give autocomplete and compile-time validation.
- **Why we picked it:** Maintained by Google, zero runtime overhead (types only), prevents typos in structured data properties.
- **License:** Apache-2.0

### Description

schema-dts provides `WithContext<T>` wrapper and typed interfaces for every Schema.org type. Import specific types (e.g., `LocalBusiness`, `FAQPage`, `Service`) and get full IDE autocomplete. No runtime JS — pure type layer.

### Implementation notes

- Install as dev dependency: `npm i -D schema-dts`
- Import types: `import type { WithContext, LocalBusiness } from 'schema-dts'`
- Type existing JSON-LD objects for validation without changing runtime behavior
- Sanitize output with `.replace(/</g, '\\u003c')` per Next.js docs to prevent XSS

### Links

- Docs / Source: https://github.com/google/schema-dts
- NPM: https://www.npmjs.com/package/schema-dts

## Next.js Metadata API (built-in)

- **Version:** 16.2.x (ships with Next.js)
- **What it does:** Declarative metadata via `export const metadata` or `generateMetadata()` in Server Components. Automatic merge across nested layouts.
- **Why we picked it:** Already in use. Native support for sitemap.ts, robots.ts, opengraph-image.tsx, icon file conventions.

### Description

The Metadata API handles title templates, canonical URLs, OG tags, Twitter cards, and robots directives. File-based conventions (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`) generate routes automatically. No third-party SEO package needed.

### Implementation notes

- Use `metadataBase` for resolving relative OG image URLs (already set)
- `generateMetadata` for dynamic pages (not needed yet — single page)
- Sitemap supports image entries natively for visual content discovery
- Viewport exported separately from metadata (already correct)

### Links

- Metadata guide: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- JSON-LD guide: https://nextjs.org/docs/app/guides/json-ld
- generateMetadata API: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Sitemap convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap

## BreadcrumbList Schema

- **Version:** Schema.org (vocabulary, not a package)
- **What it does:** Tells search engines the navigation hierarchy. Produces breadcrumb rich snippets in SERPs.
- **Why we picked it:** Single-page site with anchor sections benefits from virtual breadcrumbs showing Početna > Usluge > O nama > Kontakt path.

### Description

BreadcrumbList is a Schema.org type with `itemListElement` array of `ListItem` entries. Each has `position`, `name`, and `item` (URL). For a single-page site, items link to section anchors.

### Implementation notes

- Add as separate `<script type="application/ld+json">` in layout or page
- Each section anchor (e.g., `#usluge`) maps to a ListItem
- Google renders breadcrumbs in search results if valid
- Validate with Rich Results Test: https://search.google.com/test/rich-results

### Links

- Schema.org spec: https://schema.org/BreadcrumbList

## ProfessionalService Schema

- **Version:** Schema.org (vocabulary)
- **What it does:** More specific than LocalBusiness — represents a professional service provider (engineering, consulting, etc.).
- **Why we picked it:** CERTUS PROJEKT is a professional engineering service; `ProfessionalService` inherits from `LocalBusiness` and is the more precise type for Google's understanding.

### Description

ProfessionalService includes all LocalBusiness properties plus signals that the business provides professional/technical services. Can coexist with or replace the current LocalBusiness markup. Adding `hasOfferCatalog` with typed `Service` entries already in use works directly.

### Implementation notes

- Change `@type` from `LocalBusiness` to `ProfessionalService` (subtype, inherits all properties)
- Keep all existing properties (address, geo, openingHours, offers)
- Add `knowsAbout` array for expertise signals
- Add `aggregateRating` if reviews are collected in the future

### Links

- Schema.org spec: https://schema.org/ProfessionalService

## Croatian Local SEO Strategy

- **What it does:** Signals to Google that the business serves the Požega/Slavonia region of Croatia.
- **Why we picked it:** 95%+ of Croatian searches go through Google. Local SEO directly impacts map pack visibility.

### Description

Croatian local SEO involves NAP consistency, Google Business Profile optimization, local directory listings, and geo-specific structured data. The site already has geo meta tags and areaServed in schema. Key gaps: Google Business Profile optimization, Croatian directory listings, and local backlink strategy.

### Implementation notes

- Ensure Google Business Profile is claimed and matches site data (address, phone, hours)
- Register on Croatian directories: Poslovna.hr, MojaFirma.hr, Njuškalo (if applicable)
- NAP (Name, Address, Phone) must match exactly across all listings
- Add `sameAs` property to schema linking to Google Business Profile and directory listings
- Long-tail Croatian keywords (e.g., "energetski certifikat Požega cijena") in content

### Links

- Google Business Profile: https://business.google.com
- Croatian SEO guide: https://www.ranktracker.com/blog/a-complete-guide-for-doing-seo-in-croatian/
- Google multi-regional sites: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites

## Open questions

- Does CERTUS PROJEKT have a Google Business Profile already claimed?
- Are customer reviews/testimonials available for `aggregateRating` schema?
- Will the site expand to multiple pages (e.g., individual service pages) in the future?
- Are there existing listings on Croatian business directories to sync NAP with?
