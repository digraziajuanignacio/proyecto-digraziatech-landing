import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { brandConfig } from "@/config/brand.config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F4F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${brandConfig.brand.name} | ${brandConfig.brand.tagline} en ${brandConfig.contact.location.shortLabel}`,
  description: brandConfig.seo.description,
  keywords: [...brandConfig.seo.keywords],
  authors: [{ name: brandConfig.brand.ownerName }],
  openGraph: {
    title: `${brandConfig.brand.name} — ${brandConfig.brand.tagline}`,
    description: brandConfig.seo.description,
    type: "website",
    locale: "es_AR",
    siteName: brandConfig.brand.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brandConfig.brand.name,
    description: brandConfig.seo.description,
    email: brandConfig.contact.email,
    telephone: brandConfig.contact.whatsappDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: brandConfig.contact.location.neighborhood,
      addressRegion: brandConfig.contact.location.city,
      addressCountry: "AR",
    },
    areaServed: brandConfig.contact.location.nearbyZones,
    sameAs: [brandConfig.contact.instagramUrl],
  };

  return (
    <html
      lang="es-AR"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased selection:bg-[#15803D]/15 selection:text-[#141517]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
