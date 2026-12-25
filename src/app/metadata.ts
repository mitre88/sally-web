import type { Metadata } from "next";

export const socialImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Sally: Your Fasting Companion",
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = `${title} | Sally Fasting App`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Sally: Your Fasting Companion",
      url: path,
      title: socialTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}
