import {
  BookButton,
  GhostLink,
  OfferCards,
  OfferCta,
  OfferPage,
  OfferSection,
  OfferSteps,
} from "@/components/offer-page";
import { Reveal } from "@/components/reveal";
import { SectionBridge } from "@/components/section-bridge";
import { CaseStudyStructuredData } from "@/components/structured-data";
import { siteConfig } from "@/config/site";
import { caseStudies, categoryName, getCaseStudy } from "@/data/case-studies";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = { params: Promise<{ slug: string }> };

/** Every case study is prerendered; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  const path = `/work/${study.slug}`;
  const title = `${study.seoTitle} | ${siteConfig.name}`;
  return {
    title: study.seoTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    ...(study.indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: "article",
      locale: "en_GB",
      url: path,
      siteName: siteConfig.name,
      title,
      description: study.metaDescription,
    },
    twitter: { card: "summary_large_image", title, description: study.metaDescription },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const more = [1, 2].map((n) => caseStudies[(index + n) % caseStudies.length]);
  const live = study.url !== "#" ? study.url : null;
  const facts = [
    { term: "Sector", value: study.sector },
    { term: "System", value: categoryName(study.category) },
    { term: "Focus", value: study.tags.join(", ") },
  ];

  return (
    <OfferPage>
      <CaseStudyStructuredData study={study} />

      {/* ---------------- Hero ---------------- */}
      <section className="relative px-6 pb-16 pt-32 lg:px-12 lg:pt-40">
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal immediate>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-4">
                <li>
                  <Link href="/" className="transition-colors hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/work" className="transition-colors hover:text-ink">
                    Work
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink-3">
                  {study.title}
                </li>
              </ol>
            </nav>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal immediate delay={80} className="lg:col-span-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-3">
                Case study · {study.sector}
              </p>
              <h1 className="mt-6 text-balance font-display text-[2.4rem] leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]">
                <span className="text-gradient">{study.title}: </span>
                <span className="text-ink-3">{study.headline}</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={160} className="lg:col-span-4 lg:self-end">
              <p className="text-lg font-light leading-relaxed text-ink-2">{study.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookButton>Build something similar</BookButton>
                {live && (
                  <Link
                    href={live}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-center gap-2 border-b border-line pb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2 transition-colors hover:border-ink/40 hover:text-ink"
                  >
                    Visit live site
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                )}
              </div>
            </Reveal>
          </div>

          {/* Screens: the listing's desktop shot, with the phone view beside it when there is one */}
          <Reveal immediate delay={240} className="relative mt-14 lg:mt-16">
            <div className="panel overflow-hidden rounded-2xl p-2">
              <img
                src={study.image}
                alt={`${study.title} desktop interface: ${study.description}`}
                width={1600}
                height={890}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/9] w-full rounded-xl object-cover object-top"
              />
            </div>
            {study.mobileImage && (
              <div className="panel absolute -bottom-10 right-4 hidden w-[200px] overflow-hidden rounded-[1.75rem] p-1.5 shadow-2xl md:block lg:right-10 lg:w-[230px]">
                <img
                  src={study.mobileImage}
                  alt={`${study.title} on a phone`}
                  width={780}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-[1.4rem]"
                />
              </div>
            )}
          </Reveal>

          <Reveal>
            <dl className="mt-20 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {facts.map(({ term, value }) => (
                <div key={term}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-4">
                    {term}
                  </dt>
                  <dd className="mt-2 text-[15px] font-light text-ink-2">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Challenge + results ---------------- */}
      <OfferSection
        id="challenge"
        label="The challenge"
        title={`What ${study.title} had to solve`}
        intro={<p>{study.challenge}</p>}
      >
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {study.achievements.map((result, i) => (
            <Reveal as="li" key={result} delay={i * 90}>
              <div className="panel flex h-full items-start gap-4 rounded-2xl p-7">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-signal-soft">
                  <Check className="h-3.5 w-3.5 text-signal" strokeWidth={2.25} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-4">
                    Result {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug text-ink md:text-2xl">
                    {result}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </OfferSection>

      <SectionBridge />

      {/* ---------------- What we built ---------------- */}
      <OfferSection
        id="build"
        label="What we built"
        title={`How the ${study.title} system works`}
        glow="signal"
      >
        {study.steps.length >= 4 ? (
          <OfferSteps steps={study.steps} />
        ) : (
          <OfferCards items={study.steps} columns={3} />
        )}
      </OfferSection>

      {/* ---------------- Capabilities ---------------- */}
      <OfferSection
        id="capabilities"
        label="Capabilities"
        title={`Inside ${study.title}`}
        intro={
          <p>
            The parts of the system that do the work, built by {siteConfig.name} as one product
            rather than a set of tools stitched together.
          </p>
        }
      >
        <ul className="panel grid grid-cols-1 divide-y divide-line overflow-hidden rounded-2xl md:grid-cols-2 md:divide-y-0">
          {study.capabilities.map((capability) => (
            <li
              key={capability}
              className="flex items-center gap-4 border-line px-7 py-5 md:border-b md:odd:border-r"
            >
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-signal/70" />
              <span className="text-[15px] font-light text-ink-2">{capability}</span>
            </li>
          ))}
        </ul>
      </OfferSection>

      {/* ---------------- More work ---------------- */}
      <OfferSection id="more" label="More work" title="Other systems we've shipped">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {more.map((other, i) => (
            <Reveal key={other.slug} delay={i * 90} className="h-full">
              <Link
                href={`/work/${other.slug}`}
                className="panel panel-hover group flex h-full flex-col overflow-hidden rounded-2xl p-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-0">
                  <img
                    src={other.image}
                    alt={`${other.title}: ${other.description}`}
                    width={1600}
                    height={890}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-1000 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-end justify-between gap-6 px-5 pb-6 pt-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-4">
                      {categoryName(other.category)}
                    </span>
                    <h3 className="mt-3 font-display text-2xl text-ink">{other.title}</h3>
                  </div>
                  <ArrowRight
                    className="mb-1 h-4 w-4 shrink-0 text-ink-4 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <GhostLink href="/work">All case studies</GhostLink>
        </div>
      </OfferSection>

      <OfferCta
        title={`Want a system like ${study.title}?`}
        muted="Let's map yours."
        body="A free 30-minute architecture call. We look at where the work stalls and tell you straight whether AI or plain software is the right fix."
        button="Book a Call"
        note="Free 30-min architecture call · Reply within 24 hours"
      />
    </OfferPage>
  );
}
