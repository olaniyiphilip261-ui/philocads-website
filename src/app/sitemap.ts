import type { MetadataRoute } from "next";
import { mainNav, policyNav, serviceNav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...mainNav, ...serviceNav, ...policyNav];
  return pages.map(({ href }) => ({
    url: new URL(href, site.url).toString(),
    changeFrequency: href === "/" ? "weekly" : "monthly",
    priority: href === "/" ? 1 : href === "/services" ? 0.9 : 0.7,
  }));
}
