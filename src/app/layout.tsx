import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shoty Homes | Premium Construction, Finishing & Engineering Services",
    template: "%s | Shoty Homes",
  },
  description:
    "Shoty Homes delivers world-class interior decoration, house finishing, painting services and structural engineering. Building trust, quality and excellence in every project.",
  keywords: [
    "construction company",
    "interior decoration",
    "house finishing",
    "painting services",
    "structural engineering",
    "Shoty Homes",
    "home renovation",
    "property finishing",
  ],
  authors: [{ name: "Shoty Homes" }],
  creator: "Shoty Homes",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shotyhomes.com",
    siteName: "Shoty Homes",
    title: "Shoty Homes | Premium Construction & Engineering",
    description:
      "Expert interior decoration, house finishing, painting and structural engineering services. Quality. Creativity. Integrity. Excellence.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shoty Homes - Premium Construction & Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shoty Homes | Premium Construction & Engineering",
    description:
      "Expert interior decoration, house finishing, painting and structural engineering services.",
  },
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
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Shoty Homes",
              description:
                "Premium construction, interior decoration, house finishing, painting and structural engineering services.",
              "@id": "https://shotyhomes.com",
              url: "https://shotyhomes.com",
              telephone: "+234-800-000-0000",
              address: {
                "@type": "PostalAddress",
                addressCountry: "NG",
              },
              geo: {
                "@type": "GeoCoordinates",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "14:00",
                },
              ],
              sameAs: ["https://instagram.com/shotyhomes"],
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body className="bg-white text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
