/**
 * FAQ content rendered in the on-page accordion and mirrored verbatim in the
 * FAQPage structured data. Google requires the schema text to match what the
 * visitor can see, so both consumers import from here.
 */
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "what-we-build",
    question: "What does WebChain Studio actually build?",
    answer:
      "WebChain Studio builds custom AI agents and workflow automation: systems that read what comes in, decide what to do and act inside your existing tools, plus LLM integrations for the software you already run. Everything is built for production, tested, monitored and owned by you.",
  },
  {
    id: "intro-call",
    question: "What happens on the intro call?",
    answer:
      "Thirty minutes, no pitch deck. We map where work stalls in your operation, pick out what an AI agent could run on its own, and tell you honestly whether AI or plain software is the better fix. You leave with a clear picture either way.",
  },
  {
    id: "speed",
    question: "How long does it take to build an AI agent?",
    answer:
      "A working prototype comes first, in weeks rather than quarters. We test it against known answers until the quality is proven, then add guardrails before anything goes live. The speed comes from tight scoping, not from skipping testing.",
  },
  {
    id: "team",
    question: "Do we need an in-house AI team to run this?",
    answer:
      "No. Systems are delivered documented and monitored, and are built to run without babysitting. We can stay on to keep improving them, or hand over a codebase your own engineers can maintain like any other software.",
  },
  {
    id: "pricing",
    question: "How much does a custom AI agent cost?",
    answer:
      "Each phase has a fixed scope and a fixed price, quoted after the first call. You commit to one phase at a time, starting with mapping the work, so you see evidence before you fund the build. There is no open-ended retainer to get started.",
  },
];
