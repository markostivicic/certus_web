# Plan: SEO Overhaul — Structured Data, Semantic HTML & Local Optimization

Spec: ./spec.md

## Tasks

1. [x] [config] Install schema-dts@2.0.0 as devDependency — needs: — — verify: `npx tsc --noEmit`

2. [x] [backend, seo] Create lib/schemas.ts with typed ProfessionalService, FAQPage, BreadcrumbList, WebSite, and Service schemas — needs: 1 — verify: `npx tsc --noEmit`

3. [x] [frontend, seo] Refactor app/layout.tsx to import schemas from lib/schemas.ts, render with XSS-safe serialization, add hreflang and preconnect link tags, expand keywords — needs: 2 — verify: `npx tsc --noEmit`

4. [x] [frontend, seo] Audit and fix heading hierarchy across all section components (h1 in Hero only, h2 for sections via SectionHeader, h3 for subsections) — needs: — — verify: `npm run build`

5. [x] [frontend, seo] Audit and update image alt text and aria-labels across all section components with descriptive Croatian text — needs: — — verify: `npm run build`

6. [x] [seo] Update app/sitemap.ts to include image metadata for the homepage entry — needs: — — verify: `npm run build`

7. [x] [config, security] Add Content-Security-Policy-Report-Only header and preconnect headers to next.config.ts — needs: — — verify: `npm run build`

8. [x] [test] Final build verification and structured data validation — needs: 1,2,3,4,5,6,7 — verify: `npm run build`

## Dependencies

- Parallel batch A: tasks 4, 5, 6, 7 (no shared files, no shared symbols)
- Sequential chain B: task 1 → task 2 → task 3 (schema-dts install → schema definitions → layout integration)
- Batch A and chain B are independent — can run in parallel
- Sequential after A+B: task 8 (final verification needs all prior tasks complete)

## Interfaces

- `professionalServiceSchema: WithContext<ProfessionalService>` — created in task 2, imported in task 3
- `faqSchema: WithContext<FAQPage>` — created in task 2, imported in task 3
- `breadcrumbSchema: WithContext<BreadcrumbList>` — created in task 2, imported in task 3
- `webSiteSchema: WithContext<WebSite>` — created in task 2, imported in task 3
- `serviceSchemas: WithContext<Service>[]` — created in task 2, imported in task 3
- `serializeJsonLd(data: object): string` — helper in task 2 (`JSON.stringify(data).replace(/</g, '\\u003c')`), used in task 3
- `SITE_URL: string` — constant `"https://certusprojekt.hr"` in lib/schemas.ts, used by all schema exports

## Verification

- [ ] `npx tsc --noEmit` passes with zero errors after all tasks
- [ ] `npm run build` completes successfully — all routes generated including `/robots.txt`, `/sitemap.xml`, `/opengraph-image`
- [ ] View page source of built site: 5 `<script type="application/ld+json">` blocks present (ProfessionalService, FAQPage, BreadcrumbList, WebSite, Service)
- [ ] All JSON-LD blocks use `<` instead of raw `<` in serialized output
- [ ] `<link rel="alternate" hreflang="hr">` present in HTML head
- [ ] `<link rel="preconnect">` tags present for Google Fonts origins
- [ ] `Content-Security-Policy-Report-Only` header present in next.config.ts headers config
- [ ] Exactly one `<h1>` on the page; section components use `<h2>`; subsections use `<h3>`
- [ ] No `<Image>` component has empty or missing `alt` attribute
- [ ] `keywords` metadata includes long-tail Croatian phrases

## Smoke Tests

### 1. Structured data renders in page source

**Goal:** Verify all JSON-LD blocks appear in the rendered HTML.

**Steps:**
1. Run `npm run build && npm run start`
2. Open http://localhost:3000 in Chrome
3. Right-click → View Page Source
4. Search for `application/ld+json`
5. Count the script blocks — expect 5 (ProfessionalService, FAQPage, BreadcrumbList, WebSite, Service)
6. Verify ProfessionalService block contains `"@type":"ProfessionalService"` and `"sameAs"` property
7. Verify no block contains a raw `<` character inside JSON (should be `<`)

**Expected:** Five JSON-LD script blocks in page source, all with correct `@type` values and XSS-safe serialization.

### 2. Google Rich Results Test validation

**Goal:** Confirm structured data passes Google's validator.

**Steps:**
1. Open https://search.google.com/test/rich-results
2. Enter the deployed URL or paste the page HTML source
3. Run the test
4. Check detected schemas: ProfessionalService, FAQPage, BreadcrumbList, WebSite

**Expected:** All four schema types detected with no errors. FAQPage shows 4 questions. BreadcrumbList shows 4 items.

### 3. Heading hierarchy check

**Goal:** Verify exactly one h1 and proper h2/h3 nesting.

**Steps:**
1. Open http://localhost:3000 in Chrome
2. Open DevTools → Console
3. Run: `document.querySelectorAll('h1').length`
4. Run: `document.querySelectorAll('h2').length`
5. Run: `document.querySelectorAll('h3').length`

**Expected:** Exactly 1 `h1` (Hero title). Multiple `h2` elements (one per section). Multiple `h3` elements (services, process steps). No heading level skips.

### 4. Security headers present

**Goal:** Verify CSP report-only header is served.

**Steps:**
1. Run `npm run build && npm run start`
2. Open http://localhost:3000 in Chrome
3. Open DevTools → Network tab
4. Click on the document request (localhost:3000)
5. Check Response Headers for `Content-Security-Policy-Report-Only`

**Expected:** CSP report-only header present with policy allowing self, Google Fonts, and Vercel Analytics origins.

### 5. Hreflang and preconnect tags

**Goal:** Verify meta link tags are present in HTML head.

**Steps:**
1. View page source of http://localhost:3000
2. Search for `hreflang="hr"`
3. Search for `rel="preconnect"`

**Expected:** One `<link rel="alternate" hreflang="hr" href="https://certusprojekt.hr" />` tag. Two preconnect links for `fonts.googleapis.com` and `fonts.gstatic.com`.
