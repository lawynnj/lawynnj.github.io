import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/works", "/about", ...getWork().map(({ slug }) => `/works/${slug}`)];
  return paths.map((path) => ({ url: site.url + path }));
}
