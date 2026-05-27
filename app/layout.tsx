import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://certusprojekt.hr";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8faf5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1f12" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "CERTUS PROJEKT d.o.o. — Energetski certifikati i strojarski projekti | Požega",
    template: "%s | CERTUS PROJEKT d.o.o.",
  },
  description:
    "Strojarski inženjer iz Požege. Energetski certifikati, strojarski projekti grijanja, hlađenja, ventilacije, plinskih instalacija, vodovoda i kanalizacije. Brza i pouzdana usluga.",
  keywords: [
    "energetski certifikat",
    "energetski certifikat Požega",
    "strojarski projekt",
    "strojarski inženjer Požega",
    "grijanje",
    "hlađenje",
    "ventilacija",
    "plinske instalacije",
    "energetska obnova",
    "vodovod i kanalizacija",
    "toplinska zaštita",
    "energetsko certificiranje",
    "CERTUS PROJEKT",
  ],
  authors: [{ name: "CERTUS PROJEKT d.o.o." }],
  creator: "CERTUS PROJEKT d.o.o.",
  publisher: "CERTUS PROJEKT d.o.o.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "CERTUS PROJEKT d.o.o. — Energetski certifikati i strojarski projekti",
    description:
      "Vaš partner za energetsku učinkovitost i strojarske projekte u Požegi. Energetski certifikati, projekti grijanja, hlađenja, ventilacije i više.",
    url: siteUrl,
    siteName: "CERTUS PROJEKT d.o.o.",
    locale: "hr_HR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CERTUS PROJEKT d.o.o.",
    description:
      "Energetski certifikati i strojarski projekti u Požegi.",
  },
  other: {
    "geo.region": "HR-11",
    "geo.placename": "Požega",
    "geo.position": "45.3375;17.6855",
    ICBM: "45.3375, 17.6855",
  },
};

// Schema.org LocalBusiness structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: "CERTUS PROJEKT d.o.o.",
  description:
    "Strojarski inženjer iz Požege. Energetski certifikati, strojarski projekti grijanja, hlađenja, ventilacije, plinskih instalacija, vodovoda i kanalizacije.",
  url: siteUrl,
  telephone: "+38598631157",
  email: "certusprojektdoo@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Svetog Roka 54",
    addressLocality: "Požega",
    postalCode: "34000",
    addressCountry: "HR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.3375,
    longitude: 17.6855,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
  priceRange: "$$",
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 45.3375,
      longitude: 17.6855,
    },
    geoRadius: "50000",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Strojarske i energetske usluge",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Energetski certifikati" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Energetska obnova zgrada" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Strojarski projekti grijanja" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Strojarski projekti hlađenja" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ventilacija" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plinske instalacije" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vodovod i kanalizacija" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Toplinska zaštita" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly site description" />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
