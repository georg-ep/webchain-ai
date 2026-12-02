import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { ogCard } from "@/lib/og-card";

export const alt = "WebChain Studio case study";
export { contentType, size } from "@/lib/og-card";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug);
  return ogCard({
    eyebrow: `Case study · ${study?.sector ?? "WebChain Studio"}`,
    headline: `${study?.title ?? "WebChain Studio"}:`,
    muted: study?.headline ?? "",
    blurb: study?.description ?? "",
  });
}
