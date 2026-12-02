import { selectedWorks, type Project } from "@/data/projects";

/**
 * Long-form copy for /work/[slug]. Keyed by the project id in data/projects.ts,
 * which still owns the title, image, live URL, tags and headline results, so
 * the carousel and the case study never disagree.
 *
 * Everything here restates the project listing or what the live product
 * shows. Do not add clients, numbers or stack details that are not true.
 */
export interface CaseStudyStep {
  title: string;
  body: string;
}

export interface CaseStudyCopy {
  /** <title> before the site suffix. Keep it under ~42 characters. */
  seoTitle: string;
  /** Meta description, 120 to 155 characters. */
  metaDescription: string;
  /** Second half of the two-tone H1, after the project name. */
  headline: string;
  sector: string;
  /** The problem the system exists to remove. */
  challenge: string;
  /** What we built, in the order the system works. */
  steps: CaseStudyStep[];
  capabilities: string[];
  /** Phone screenshot from the live product, when there is a usable one. */
  mobileImage?: string;
  /**
   * False keeps the page out of search and the sitemap until it has a real
   * write-up: an indexed page with only a few lines is a thin-content signal.
   */
  indexable: boolean;
}

const COPY: Record<string, CaseStudyCopy> = {
  pixor: {
    seoTitle: "Pixor: AI Video Generation Platform",
    metaDescription:
      "How we built Pixor, an AI studio that generates video with Sora 2 and Veo 3, adds subtitles and sound, then publishes to TikTok, Reels and Shorts.",
    headline: "an AI content studio that takes an idea to a published video.",
    sector: "Media and creator tools",
    challenge:
      "Short-form video means juggling a generation tool, an editor, a captioning app and three different upload screens. Every hand-off between them is where a post stalls, and the coordination grows with each platform you add.",
    steps: [
      {
        title: "Generate",
        body: "Sora 2 and Veo 3 render a video from a single prompt or a proven viral format, with native audio. Image models produce thumbnails and starting frames, and prompt enhancement does the wording.",
      },
      {
        title: "Customise",
        body: "A browser-based studio trims and layers clips, adds subtitles with word-level timing, brand watermarks and AI sound effects, with a real-time preview.",
      },
      {
        title: "Publish",
        body: "Accounts are connected once. Each video then posts natively to TikTok, Instagram Reels and YouTube Shorts, with no downloads and no re-uploads.",
      },
      {
        title: "Run without coordination",
        body: "Planning, generation, editing and publishing sit in one pipeline, so content keeps moving across platforms without someone passing files between tools.",
      },
    ],
    capabilities: [
      "AI video generation with Sora 2 and Veo 3",
      "AI image generation for thumbnails and frames",
      "Auto subtitles with word-level timing",
      "Brand kits and watermarks",
      "AI sound effects and music",
      "One-click publishing to TikTok, Reels and Shorts",
    ],
    mobileImage: "/work/pixor-mobile.webp",
    indexable: true,
  },
  oxium: {
    seoTitle: "Oxium: Autonomous DEX Trading System",
    metaDescription:
      "How we built Oxium, a decentralised exchange with swaps, limit orders and a live order book, making market decisions continuously: $50M+ executed volume.",
    headline: "a trading and liquidity system that decides at market speed.",
    sector: "Decentralised finance",
    challenge:
      "Crypto markets never close. Trading and liquidity decisions made by hand are slow and inconsistent, and they stop whenever the people making them do.",
    steps: [
      {
        title: "One trading surface",
        body: "Swaps and limit orders sit beside a live order book and trade feed, with open orders, positions and order history in the same view.",
      },
      {
        title: "Wallet-native",
        body: "Traders connect a wallet and trade directly, as on any decentralised exchange, with every market one click away.",
      },
      {
        title: "Continuous execution",
        body: "Behind the interface, the trading and liquidity logic executes market decisions continuously, without waiting on manual intervention.",
      },
    ],
    capabilities: [
      "Token swaps",
      "Limit orders",
      "Live order book and trade feed",
      "Positions and order history",
      "Wallet connection",
      "Autonomous liquidity execution",
    ],
    indexable: true,
  },
  solar: {
    seoTitle: "Solar: AI Farm Automation Platform",
    metaDescription:
      "How we built Solar, a farm platform where sensors, drones and smart irrigation monitor fields, predict faults and correct them: 30% efficiency gains.",
    headline: "farm infrastructure that monitors, predicts and corrects itself.",
    sector: "Agritech and energy",
    challenge:
      "Fields, irrigation networks and machinery are spread across remote sites. Watching all of it by hand means problems are found late, water and energy are wasted, and maintenance runs on a calendar instead of on need.",
    steps: [
      {
        title: "Monitor",
        body: "A network of sensors, drones and machines reports field conditions, irrigation and equipment status in real time, including from remote rural sites.",
      },
      {
        title: "Predict",
        body: "Edge-computing AI turns raw field data into insight where it is collected: yield against expectation, water used and nutrient levels, field by field.",
      },
      {
        title: "Correct",
        body: "Irrigation adjusts itself, tractors navigate by GPS, and maintenance is scheduled by prediction rather than by an operator.",
      },
      {
        title: "Expand",
        body: "New sensors join the network plug-and-play and start coordinating with the rest automatically, with no setup.",
      },
    ],
    capabilities: [
      "Real-time field monitoring",
      "Smart irrigation",
      "Autonomous GPS navigation",
      "Predictive maintenance",
      "Yield, water and nutrient analytics",
      "Plug-and-play sensor network",
    ],
    mobileImage: "/work/solar-mobile.webp",
    indexable: true,
  },
  "database-manager": {
    seoTitle: "Database Manager: Self-Managing Database",
    metaDescription:
      "How we built Database Manager, a self-managing relational cloud database that tunes queries, adapts schemas and stays up under changing load: 5x faster.",
    headline: "data infrastructure that tunes and maintains itself.",
    sector: "Developer infrastructure",
    challenge:
      "Databases drift as an application grows: queries slow down, schemas need changing and load moves around. Keeping performance up usually means a specialist tuning by hand and downtime for every change.",
    steps: [
      {
        title: "Global by default",
        body: "Global clusters give low-latency access wherever users are, with serverless triggers and built-in monitoring and alerts.",
      },
      {
        title: "Developer-first",
        body: "A relational, PostgreSQL-based core with a query API that filters and sorts by any field however deeply nested, including geospatial and time-series data.",
      },
      {
        title: "Self-managing",
        body: "The system optimises its own queries, adapts schemas and maintains uptime as load changes, without anyone tuning it by hand.",
      },
      {
        title: "Secure at rest",
        body: "Personal data is encrypted with AES-256 at rest, with explicit consent flows where they are needed.",
      },
    ],
    capabilities: [
      "Global clusters",
      "Serverless triggers",
      "Monitoring and alerts",
      "Automatic query optimisation",
      "Schema adaptation",
      "AES-256 encryption at rest",
    ],
    mobileImage: "/work/database-manager-mobile.webp",
    indexable: true,
  },
  "vogue-fashion": {
    seoTitle: "Vogue Fashion: Autonomous E-commerce",
    metaDescription:
      "How we built Vogue Fashion's commerce system, which adjusts inventory, pricing and recommendations automatically from real-time demand signals.",
    headline: "a store that adjusts stock, price and picks as demand moves.",
    sector: "Fashion e-commerce",
    challenge:
      "Fashion demand shifts by the day. Restocking, repricing and merchandising by hand always lags behind it, which leaves overstock on one line and missed sales on the next.",
    steps: [
      {
        title: "Read demand",
        body: "Real-time demand signals feed one decision layer instead of a set of separate reports.",
      },
      {
        title: "Decide stock and price",
        body: "Inventory and pricing decisions are made automatically as demand changes.",
      },
      {
        title: "Merchandise",
        body: "Recommendations follow demand, so conversion improves without manual campaigns.",
      },
    ],
    capabilities: [
      "Real-time demand signals",
      "Automated inventory decisions",
      "Dynamic pricing",
      "Demand-led recommendations",
    ],
    indexable: false,
  },
  stellar: {
    seoTitle: "Stellar: Autonomous API Security",
    metaDescription:
      "How we built Stellar, an API security platform that detects, evaluates and mitigates threats without human escalation, aligned with OWASP standards.",
    headline: "API security that detects, decides and responds on its own.",
    sector: "Cybersecurity",
    challenge:
      "APIs are the most exposed part of a modern application. Reviewing every suspicious request by hand does not scale, and a threat that waits for an operator has already done its damage.",
    steps: [
      {
        title: "Pre-built protection",
        body: "A set of pre-built APIs protects the application from common web attacks, aligned with OWASP standards.",
      },
      {
        title: "Identity and access",
        body: "Authentication services, social login and role-based, dynamic access control for every end user.",
      },
      {
        title: "Autonomous response",
        body: "Threats are detected, evaluated and mitigated by the system itself, without escalating to a person.",
      },
    ],
    capabilities: [
      "Protection from common web attacks",
      "OWASP-aligned controls",
      "Authentication and social login",
      "Dynamic access control",
      "Automated threat mitigation",
    ],
    mobileImage: "/work/stellar-mobile.webp",
    indexable: true,
  },
  porchlight: {
    seoTitle: "Porchlight: UK Property Search Aggregator",
    metaDescription:
      "How we built Porchlight, which searches Rightmove, Zoopla, SpareRoom and OpenRent at once and merges every UK listing into one feed, newest first.",
    headline: "every UK home to rent or buy, in one search.",
    sector: "Property technology",
    challenge:
      "Anyone looking for a home in the UK checks four portals: Rightmove, Zoopla, SpareRoom and OpenRent. Each lists, sorts and prices differently, so the newest home is easy to miss and comparing across them is manual work.",
    steps: [
      {
        title: "Newest first, from everywhere",
        body: "All four portals' results land in one list in the order they were listed, to the minute where the portal says, so a flat that went up at 9:12 sits above one from yesterday.",
      },
      {
        title: "One true sort",
        body: "Prices are normalised across sources, so sorting by price compares like with like.",
      },
      {
        title: "Who to call, on the card",
        body: "Photos scroll right in the results, and the agent's or landlord's number is looked up when you ask for it, without opening the listing.",
      },
      {
        title: "Straight about the gaps",
        body: "When a portal is down or cannot apply a filter, Porchlight says so next to its name instead of quietly leaving homes out.",
      },
      {
        title: "Easy on the portals",
        body: "The same search within ten minutes is answered from memory, so browsing back and forth never hammers anyone's site.",
      },
    ],
    capabilities: [
      "Rightmove, Zoopla, SpareRoom and OpenRent in one query",
      "Homes to rent, to buy and rooms",
      "Normalised prices across portals",
      "Photo galleries inside the results",
      "On-demand agent and landlord contact",
      "Live source status",
    ],
    mobileImage: "/work/porchlight-mobile.webp",
    indexable: true,
  },
};

export type CaseStudy = Project & CaseStudyCopy & { slug: string };

/** Every project with a write-up, in carousel order. */
export const caseStudies: CaseStudy[] = selectedWorks.flatMap((project) => {
  const copy = COPY[project.id];
  return copy ? [{ ...project, ...copy, slug: project.id }] : [];
});

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** "07 — Autonomous Data Aggregation" → "Autonomous Data Aggregation". */
export const categoryName = (category: string) => category.split(" — ").pop() ?? category;
