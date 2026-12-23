import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SOLUTIONS } from "@/lib/solutions";

// Written out at build time (the site is a static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add public, canonical marketing pages here as they are published.
  // Omit lastModified until actual content modification dates are available.
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/features` },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/guides` },
    { url: `${SITE_URL}/guides/reconcile-stock-across-branches`, lastModified: "2026-10-14" },
    ...Object.values(SOLUTIONS).map(page => ({ url: `${SITE_URL}/${page.slug}` })),
  ];
}
