import type {
  WithContext,
  ProfessionalService,
  FAQPage,
  BreadcrumbList,
  WebSite,
  Service,
} from "schema-dts";

export const SITE_URL = "https://certusprojekt.hr";

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const professionalServiceSchema: WithContext<ProfessionalService> = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "CERTUS PROJEKT d.o.o.",
  description:
    "Strojarski inženjer iz Požege. Energetski certifikati, strojarski projekti grijanja, hlađenja, ventilacije, plinskih instalacija, vodovoda i kanalizacije.",
  url: SITE_URL,
  telephone: "+38598631157",
  email: "certusprojektdoo@gmail.com",
  sameAs: [
    "https://www.google.com/maps/place/CERTUS+PROJEKT+D.O.O.",
  ],
  knowsAbout: [
    "Energetski certifikati",
    "Strojarski projekti grijanja",
    "Strojarski projekti hlađenja",
    "Ventilacija",
    "Plinske instalacije",
    "Vodovod i kanalizacija",
    "Toplinska zaštita",
    "Energetska obnova zgrada",
  ],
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

export const faqSchema: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Što je energetski certifikat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Energetski certifikat je dokument koji prikazuje energetska svojstva zgrade. Obavezan je pri prodaji ili iznajmljivanju nekretnine u Hrvatskoj.",
      },
    },
    {
      "@type": "Question",
      name: "Koliko traje izrada energetskog certifikata?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Izrada energetskog certifikata obično traje 3-5 radnih dana od pregleda objekta, ovisno o složenosti zgrade.",
      },
    },
    {
      "@type": "Question",
      name: "Koje strojarske projekte izrađujete?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Izrađujemo projekte grijanja, hlađenja, ventilacije, plinskih instalacija, vodovoda i kanalizacije te toplinske zaštite zgrada.",
      },
    },
    {
      "@type": "Question",
      name: "Pokrivate li područje izvan Požege?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Da, pokrivamo Požeško-slavonsku županiju i šire područje unutar 50 km od Požege.",
      },
    },
  ],
};

export const breadcrumbSchema: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Početna",
      item: `${SITE_URL}/#pocetna`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Usluge",
      item: `${SITE_URL}/#usluge`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "O nama",
      item: `${SITE_URL}/#o-nama`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Kontakt",
      item: `${SITE_URL}/#kontakt`,
    },
  ],
};

export const webSiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CERTUS PROJEKT d.o.o.",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  } as unknown as WebSite["potentialAction"],
};

export const serviceSchemas: WithContext<Service>[] = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Energetski certifikati",
    description: "Izrada energetskih certifikata za stambene i poslovne zgrade prema važećim propisima.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Energetsko certificiranje",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Strojarski projekti grijanja",
    description: "Projektiranje sustava grijanja prilagođenih potrebama i energetskoj učinkovitosti objekta.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Strojarski projekt",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Strojarski projekti hlađenja",
    description: "Projektiranje suvremenih sustava hlađenja za optimalan komfor i uštedu energije.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Strojarski projekt",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ventilacija",
    description: "Projekti ventilacijskih sustava za kvalitetu zraka u stambenim i poslovnim prostorima.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Strojarski projekt",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Plinske instalacije",
    description: "Projektiranje plinskih instalacija u skladu s tehničkim propisima i sigurnosnim standardima.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Strojarski projekt",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Energetska obnova zgrada",
    description: "Izrada kompletne dokumentacije za energetsku obnovu zgrada — od analize do projekta.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Energetska obnova",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Vodovod i kanalizacija",
    description: "Projekti vodovodnih i kanalizacijskih sustava za stambene i poslovne objekte.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Strojarski projekt",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Toplinska zaštita",
    description: "Projekti racionalne uporabe energije i toplinske zaštite zgrada prema normativima.",
    provider: { "@type": "ProfessionalService", name: "CERTUS PROJEKT d.o.o." },
    areaServed: { "@type": "Place", name: "Požeško-slavonska županija, Hrvatska" },
    serviceType: "Toplinska zaštita",
  },
];
