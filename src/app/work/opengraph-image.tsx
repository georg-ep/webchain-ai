import { ogCard } from "@/lib/og-card";

export const alt = "WebChain Studio case studies: AI systems we've shipped";
export { contentType, size } from "@/lib/og-card";

export default function OpengraphImage() {
  return ogCard({
    eyebrow: "WebChain Studio · Case studies",
    headline: "AI systems we've shipped,",
    muted: "and how each one works.",
    blurb:
      "AI video, DeFi trading, farm automation, API security and UK property search, built and running in production.",
  });
}
