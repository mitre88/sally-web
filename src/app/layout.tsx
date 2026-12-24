import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sally-web-roan.vercel.app"),
  title: {
    default: "Sally: Your Fasting Companion — Intermittent Fasting with AI",
    template: "%s | Sally Fasting App",
  },
  description:
    "Science-backed intermittent fasting and sole water challenges with Sally, your on-device AI companion powered by Apple Intelligence. Private, personal, and proven.",
  keywords: [
    "intermittent fasting",
    "fasting app",
    "sole water",
    "AI fasting coach",
    "Apple Intelligence",
    "health app",
    "iOS fasting",
    "12:12 fasting",
    "16:8 fasting",
    "72 hour fast",
    "fasting companion",
    "Sally app",
    "on-device AI",
    "private health",
    "SwiftData",
  ],
  authors: [{ name: "Sally App" }],
  creator: "Sally App",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sally-web-roan.vercel.app",
    siteName: "Sally: Your Fasting Companion",
    title: "Sally: Your Fasting Companion — Intermittent Fasting with AI",
    description:
      "Science-backed intermittent fasting and sole water challenges with Sally, your on-device AI companion powered by Apple Intelligence.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sally: Your Fasting Companion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sally: Your Fasting Companion",
    description:
      "Science-backed intermittent fasting with an on-device AI coach. 100% private.",
    images: ["/og-image.png"],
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Sally: Your Fasting Companion",
              applicationCategory: "HealthApplication",
              operatingSystem: "iOS 18.0+",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              description:
                "Science-backed intermittent fasting and sole water challenges with an on-device AI companion powered by Apple Intelligence.",
              author: {
                "@type": "Organization",
                name: "Sally App",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "128",
              },
            }),
          }}
        />
      </head>
      <body className="bg-cream-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
