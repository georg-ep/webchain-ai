import { siteConfig } from "@/config/site";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { faqItems } from "@/data/faq";

/**
 * JSON-LD for the organisation, the site and the service offered.
 *
 * Rendered from the server so it is present in the initial HTML, and
 * serialised with `<` escaped, which is the sanitisation Next's JSON-LD
 * guide calls for.
 */

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  // Disambiguates the brand entity against the unrelated "Webchain" coin,
  // dataset and agencies that share the name in search results.
  alternateName: siteConfig.alternateNames,
  url: siteConfig.url,
  // Google wants a square raster of at least 112x112 on a solid background.
  logo: {
    "@type": "ImageObject",
    url: `${siteConfig.url}/brand/logo-512.png`,
    width: 512,
    height: 512,
  },
  image: `${siteConfig.url}/opengraph-image`,
  description:
    "WebChain Studio is an AI systems studio that designs and builds custom AI agents, workflow automation and autonomous software, so businesses can automate the decisions their teams currently make by hand.",
  slogan: "We build systems that think, not just software that executes.",
  foundingDate: "2024",
  ...(siteConfig.email ? { email: siteConfig.email } : {}),
  areaServed: [
    { "@type": "Place", name: "United Arab Emirates" },
    { "@type": "Place", name: "United Kingdom" },
  ],
  address: [
    { "@type": "PostalAddress", ...siteConfig.registeredOffice },
    { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  ],
  knowsAbout: [
    "AI automation",
    "Autonomous systems",
    "AI agents",
    "Custom software development",
    "LLM integration",
    "Business process automation",
    "AI architecture",
    "Machine learning engineering",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    contactType: "Sales",
    availableLanguage: ["English"],
  },
  // Only profiles that actually exist: dead sameAs entries are a negative signal.
  sameAs: siteConfig.profiles,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Companies House",
    value: siteConfig.companyNumber,
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  url: siteConfig.url,
  description:
    "The AI systems studio engineering custom AI agents, workflow automation and autonomous software for businesses.",
  inLanguage: "en",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI automation and autonomous system development",
  serviceType: "AI automation",
  provider: { "@id": `${siteConfig.url}/#organization` },
  areaServed: "Worldwide",
  description:
    "Design and engineering of autonomous systems: deterministic core logic, AI reasoning at the edges, guardrails and evaluation, deployed and monitored in production.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Engagements",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cognitive mapping",
          description:
            "Defining the boundaries of deterministic logic versus probabilistic reasoning, and establishing the architectural constraints.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Model prototyping",
          description:
            "Rapid iteration of model selection, quantifying output quality against golden datasets.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Guardrail engineering",
          description:
            "Semantic filters and adversarial testing to ensure system safety and alignment.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "High-availability scale",
          description:
            "Deployment to distributed edge networks with real-time monitoring of token usage and drift.",
        },
      },
    ],
  },
};

// Mirrors the visible FAQ section word for word, which is a requirement for
// the rich result: the schema may not contain content the page does not show.
const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteConfig.url}/#faq`,
  mainEntity: faqItems.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

function JsonLd({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Site-wide: who we are and the site itself. Rendered once in the root layout. */
export function StructuredData() {
  return <JsonLd data={[organization, website]} />;
}

/**
 * Home page only: the studio's service and the FAQ. Structured data has to
 * describe what is visible on the page it sits on, so the FAQPage must not
 * ride along to /privacy or /partners.
 */
export function HomeStructuredData() {
  return <JsonLd data={[service, faq]} />;
}

/** A landing page's own service, plus its breadcrumb trail back to home. */
export function OfferStructuredData({
  path,
  name,
  serviceType,
  description,
  audience,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  audience: string;
}) {
  const url = `${siteConfig.url}${path}`;
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name,
          serviceType,
          description,
          url,
          provider: { "@id": `${siteConfig.url}/#organization` },
          areaServed: [
            { "@type": "Country", name: "United Kingdom" },
            { "@type": "Country", name: "United Arab Emirates" },
          ],
          audience: { "@type": "BusinessAudience", audienceType: audience },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: siteConfig.name, item: siteConfig.url },
            { "@type": "ListItem", position: 2, name, item: url },
          ],
        },
      ]}
    />
  );
}

const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: siteConfig.name, path: "" }, ...trail].map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${siteConfig.url}${path}`,
  })),
});

/** /work: the case studies as an ordered list, plus the breadcrumb. */
export function WorkIndexStructuredData() {
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${siteConfig.url}/work#page`,
          name: "Case studies",
          url: `${siteConfig.url}/work`,
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: caseStudies.map(({ slug, title }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: title,
              url: `${siteConfig.url}/work/${slug}`,
            })),
          },
        },
        breadcrumbs([{ name: "Work", path: "/work" }]),
      ]}
    />
  );
}

/**
 * One case study: the page, the product it describes (credited to the studio)
 * and the breadcrumb. Only facts shown on the page go in here.
 */
export function CaseStudyStructuredData({ study }: { study: CaseStudy }) {
  const url = `${siteConfig.url}/work/${study.slug}`;
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#page`,
          url,
          name: `${study.title}: ${study.headline}`,
          description: study.metaDescription,
          inLanguage: "en-GB",
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          primaryImageOfPage: `${siteConfig.url}${study.image}`,
          about: {
            "@type": "CreativeWork",
            name: study.title,
            description: study.description,
            image: `${siteConfig.url}${study.image}`,
            genre: study.sector,
            keywords: study.tags.join(", "),
            creator: { "@id": `${siteConfig.url}/#organization` },
            ...(study.url !== "#" ? { url: study.url } : {}),
          },
        },
        breadcrumbs([
          { name: "Work", path: "/work" },
          { name: study.title, path: `/work/${study.slug}` },
        ]),
      ]}
    />
  );
}
