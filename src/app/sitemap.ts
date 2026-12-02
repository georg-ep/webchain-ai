import { siteConfig } from "@/config/site";
import { caseStudies } from "@/data/case-studies";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/automation`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/partners`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/work`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Case studies still waiting for a real write-up are noindex, so they stay out.
    ...caseStudies
      .filter(({ indexable }) => indexable)
      .map(({ slug }) => ({
        url: `${siteConfig.url}/work/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    {
      url: `${siteConfig.url}/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.url}/terms`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
