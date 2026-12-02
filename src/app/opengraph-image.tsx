import { ogCard } from "@/lib/og-card";

/**
 * Social share card, generated at build time.
 *
 * The previous card pointed at the brand SVG, which none of the major
 * crawlers render, so shared links had no image at all.
 */
export const alt =
  "WebChain Studio — forward-deployed AI consultancy: AI agents and workflow automation";
export { contentType, size } from "@/lib/og-card";

export default function OpengraphImage() {
  return ogCard({
    headline: "AI consultants,",
    muted: "embedded in your team.",
    blurb:
      "A forward-deployed AI consultancy. We build and ship AI agents and automation with your engineers.",
  });
}
