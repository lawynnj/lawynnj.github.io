import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Title, description, canonical link and link preview for one page. */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : site.title;
  return {
    title: title ?? { absolute: site.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: shareTitle,
      description,
      url: path,
      images: [{ url: "/images/og.png", width: 1200, height: 630, alt: site.title }],
    },
    twitter: { card: "summary_large_image" },
  };
}
