import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://ameliaruby.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Amélia Ruby — L'élégance intemporelle | Sacs à main, marque québécoise",
    template: "%s — Amélia Ruby",
  },
  description:
    "Amélia Ruby est une marque québécoise de sacs à main basée à Montréal. Des collections soigneusement sélectionnées, des modèles personnalisés et des finitions soignées, pour une élégance intemporelle.",
  applicationName: "Amélia Ruby",
  authors: [{ name: "Amélia Ruby", url: SITE_URL }],
  creator: "Amélia Ruby",
  publisher: "Maison Amélia Ruby",
  generator: "Next.js",
  keywords: [
    "Amélia Ruby",
    "Amelia Ruby",
    "maroquinerie Montréal",
    "sac à main Montréal",
    "sac en cuir Québec",
    "sac sur mesure",
    "sac de luxe canadien",
    "marque québécoise sac à main",
    "pochette cuir Montréal",
    "sac AR",
    "luxe abordable",
  ],
  category: "fashion",
  classification: "Handbags and leather goods",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "fr-CA": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: SITE_URL,
    siteName: "Amélia Ruby",
    title: "Amélia Ruby — L'élégance intemporelle",
    description:
      "Une marque québécoise de sacs à main : collections soigneusement sélectionnées, modèles personnalisés et souci du détail.",
    images: [
      {
        url: "/hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Amélia Ruby — L'élégance intemporelle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amélia Ruby — L'élégance intemporelle",
    description:
      "Une marque québécoise de sacs à main. Chaque sac a son histoire.",
    images: ["/hero.jpeg"],
    creator: "@ameliarubyofficial",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F0F0F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "Amélia Ruby",
  alternateName: ["Maison Amélia Ruby", "Amelia Ruby"],
  url: SITE_URL,
  logo: `${SITE_URL}/hero.jpeg`,
  image: `${SITE_URL}/hero.jpeg`,
  description:
    "Marque québécoise de sacs à main fondée à Montréal par Amélia Ruby. Ses collections réunissent des modèles sélectionnés pour leur esthétique, leur fonctionnalité et leurs détails distinctifs, ainsi que des pièces personnalisées selon ses choix de styles et de finitions.",
  founder: {
    "@type": "Person",
    name: "Amélia Ruby",
  },
  foundingLocation: {
    "@type": "Place",
    name: "Montréal, Québec, Canada",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "51, rue Grand-Île",
    postalCode: "J6S 3L9",
    addressLocality: "Salaberry-de-Valleyfield",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  areaServed: [
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "France" },
    { "@type": "Country", name: "Belgium" },
    { "@type": "Country", name: "Switzerland" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@ameliaruby.com",
    contactType: "customer service",
    availableLanguage: ["French", "English"],
  },
  sameAs: [
    "https://www.instagram.com/ameliarubyofficial/",
    "https://www.facebook.com/LaRubiaCara",
  ],
  knowsAbout: [
    "Maroquinerie",
    "Sacs à main",
    "Création sur mesure",
    "Mode de luxe",
  ],
  slogan: "Chaque sac a son histoire",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Amélia Ruby",
  description:
    "Site officiel d'Amélia Ruby — sacs à main, marque québécoise.",
  inLanguage: "fr-CA",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr-CA"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
