import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  SITE_URL,
  serializeJsonLd,
  professionalServiceSchema,
  faqSchema,
  breadcrumbSchema,
  webSiteSchema,
  serviceSchemas,
} from "@/lib/schemas";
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
  metadataBase: new URL(SITE_URL),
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
    "energetski certifikat Požega cijena",
    "energetski certifikat Slavonija",
    "strojarski projekt",
    "strojarski inženjer Požega",
    "strojarski projekt grijanja Slavonija",
    "strojarski projekt grijanja cijena",
    "grijanje",
    "hlađenje",
    "ventilacija",
    "plinske instalacije",
    "energetska obnova",
    "energetska obnova zgrada Požega",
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
    canonical: SITE_URL,
    languages: {
      hr: SITE_URL,
    },
  },
  openGraph: {
    title: "CERTUS PROJEKT d.o.o. — Energetski certifikati i strojarski projekti",
    description:
      "Vaš partner za energetsku učinkovitost i strojarske projekte u Požegi. Energetski certifikati, projekti grijanja, hlađenja, ventilacije i više.",
    url: SITE_URL,
    siteName: "CERTUS PROJEKT d.o.o.",
    locale: "hr_HR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CERTUS PROJEKT d.o.o. — Energetski certifikati i strojarski projekti",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CERTUS PROJEKT d.o.o.",
    description:
      "Energetski certifikati i strojarski projekti u Požegi.",
    images: ["/og-image.png"],
  },
  other: {
    "geo.region": "HR-11",
    "geo.placename": "Požega",
    "geo.position": "45.3375;17.6855",
    ICBM: "45.3375, 17.6855",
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(professionalServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(webSiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchemas) }}
        />
        <link rel="alternate" hrefLang="hr" href={SITE_URL} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="manifest" href="/manifest.json" />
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
