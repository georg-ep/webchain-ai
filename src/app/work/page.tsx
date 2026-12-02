import { OfferCta, OfferPage } from "@/components/offer-page";
import { Reveal } from "@/components/reveal";
import { WorkIndexStructuredData } from "@/components/structured-data";
import { siteConfig } from "@/config/site";
import { caseStudies, categoryName } from "@/data/case-studies";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "AI Agent and Automation Case Studies";
const DESCRIPTION =
  "Case studies of AI agents and autonomous systems built by WebChain Studio: AI video, DeFi trading, farm automation, API security and UK property search.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/work",
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${siteConfig.name}`, description: DESCRIPTION },
};

export default function WorkPage() {
  return (
    <OfferPage>
      <WorkIndexStructuredData />

      <section className="relative px-6 pb-12 pt-32 lg:px-12 lg:pt-40">
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-3">
              Case studies · {caseStudies.length} systems
            </p>
            <h1 className="mt-6 text-balance font-display text-[2.4rem] leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]">
              <span className="text-gradient">AI systems we&apos;ve shipped, </span>
              <span className="text-ink-3">and how each one works.</span>
            </h1>
          </Reveal>
          <Reveal immediate delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-lg font-light leading-relaxed text-ink-2">
              Custom AI agents, automation and autonomous software in production, from AI video and
              DeFi trading to farm automation and UK property search.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative px-6 pb-24 lg:px-12">
        <ul className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal as="li" key={study.slug} immediate={i < 2} delay={i < 2 ? 200 + i * 80 : (i % 2) * 90} className="h-full">
              <Link
                href={`/work/${study.slug}`}
                className="panel panel-hover group flex h-full flex-col overflow-hidden rounded-2xl p-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-0">
                  <img
                    src={study.image}
                    alt={`${study.title}: ${study.description}`}
                    width={1600}
                    height={890}
                    loading={i < 2 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-1000 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-6 pt-6 lg:px-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-4">
                      {study.sector}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-ink-4">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl text-ink lg:text-3xl">{study.title}</h2>
                  <p className="mt-3 text-[14px] font-light leading-relaxed text-ink-3">
                    {study.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">
                      {categoryName(study.category)}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2 transition-colors group-hover:text-ink">
                      Read case study
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <OfferCta
        title="Have a system in mind?"
        muted="Let's map it together."
        body="A free 30-minute architecture call. We look at where the work stalls and tell you straight whether AI or plain software is the right fix."
        button="Book a Call"
        note="Free 30-min architecture call · Reply within 24 hours"
      />
    </OfferPage>
  );
}
