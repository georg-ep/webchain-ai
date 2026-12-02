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
    id: "what-we-do",
    question: "What does WebChain Studio do?",
    answer:
      "WebChain Studio is a forward-deployed AI consultancy. Our consultants work inside your team to find where AI pays off, then build and ship it with your engineers: AI agents, workflow automation and LLM features in the software you already run. Everything is built for production and owned by you.",
  },
  {
    id: "embedding",
    question: "How does a forward-deployed AI consultant work with our team?",
    answer:
      "They work as part of your team: in your codebase, your tools and your process. They use AI to move quickly, and a named person is accountable for everything that ships. Your engineers see every change and can take over at any point.",
  },
  {
    id: "intro-call",
    question: "What happens on the intro call?",
    answer:
      "Thirty minutes, no pitch deck. We map where work stalls in your team, pick out what AI could take on, and tell you honestly whether AI or plain software is the better fix. You leave with a clear picture either way.",
  },
  {
    id: "speed",
    question: "How long does it take to build an AI agent?",
    answer:
      "A working prototype comes first, in weeks rather than quarters. We test it against known answers until the quality is proven, then add guardrails before anything goes live. The speed comes from tight scoping, not from skipping testing.",
  },
  {
    id: "team",
    question: "Do we need an in-house AI team?",
    answer:
      "No. Your engineers don't need AI experience: ours bring it and work alongside them. Everything is delivered documented and monitored. We can stay on to keep improving it, or hand over a codebase your team maintains like any other software.",
  },
  {
    id: "ownership",
    question: "Who owns the code?",
    answer:
      "You do. The work is done in your repositories and is yours, with documentation your engineers can maintain.",
  },
  {
    id: "pricing",
    question: "How much does an AI consultancy engagement cost?",
    answer:
      "Each phase has a fixed scope and a fixed price, quoted after the first call. You commit to one phase at a time, starting with mapping the work, so you see evidence before you fund the build. There is no open-ended retainer to get started.",
  },
];
