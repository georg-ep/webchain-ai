"use client";

import { Scene, useOn, useStep } from "@/components/explainers/scene";
import { OrbMark } from "@/components/explainers/spark-orb";
import { cn } from "@/lib/utils";
import { Check, Mail, UserRound } from "lucide-react";

/*
 * Home hero: what an AI agent does, as one job from start to finish. A
 * customer email comes in, the agent reads it, decides and acts, and the job
 * is done. The last line is the guardrail: when it isn't sure, it asks a
 * person.
 *
 * Real text rather than a drawing, so it reads the same on a phone, stays
 * sharp at any size and is content a crawler can see.
 *
 * Beats: 0 empty · 1 email arrives · 2 Reads · 3 Decides · 4 Acts · 5 Done ·
 * 6 the person line.
 */

const STEPS = [
  { verb: "Reads", detail: "the email and the order history" },
  { verb: "Decides", detail: "it's in stock, Friday is possible" },
  { verb: "Acts", detail: "replies and books the delivery" },
] as const;

const FIRST_STEP_BEAT = 2;
const DONE_BEAT = FIRST_STEP_BEAT + STEPS.length;

const LABEL = "font-mono text-[10px] uppercase tracking-[0.22em] text-ink-4";

function Run() {
  const step = useStep();
  const on = useOn();

  return (
    <div className="panel rounded-3xl p-2">
      <div className="overflow-hidden rounded-[1.25rem] border border-line bg-surface-0">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5 sm:px-7">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-3">
            One job, start to finish
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-4">Example</span>
        </div>

        {/* Comes in */}
        <div className="x-row flex items-start gap-4 px-5 py-5 sm:px-7 sm:py-6" {...on(1)}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-1 text-ink-2">
            <Mail className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <div className="min-w-0">
            <p className={LABEL}>Comes in</p>
            <p className="mt-1.5 text-base leading-snug text-ink">
              &ldquo;Can you deliver 40 units by Friday?&rdquo;
            </p>
            <p className="mt-1 text-[13px] text-ink-3">Customer email</p>
          </div>
        </div>

        {/* The agent works through it */}
        <div className="border-t border-line bg-surface-1/70 px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center">
              <OrbMark size={52} className="mt-2" />
            </span>
            <p className={LABEL}>Your agent</p>
          </div>
          <ol className="mt-4 space-y-3.5 pl-14">
            {STEPS.map(({ verb, detail }, i) => {
              const beat = FIRST_STEP_BEAT + i;
              const finished = step > beat;
              return (
                <li key={verb} className="x-row flex items-center gap-3" {...on(beat)}>
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                      finished
                        ? "border-signal bg-signal text-surface-0"
                        : "border-signal/50 text-signal",
                    )}
                  >
                    {finished ? (
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    )}
                  </span>
                  <span className="text-[15px] leading-snug">
                    <span className="font-medium text-ink">{verb}</span>{" "}
                    <span className="text-ink-3">{detail}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Done */}
        <div className="x-row flex items-center gap-4 border-t border-line px-5 py-5 sm:px-7 sm:py-6" {...on(DONE_BEAT)}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-surface-0">
            <Check className="h-4 w-4" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className={LABEL}>Done</p>
            <p className="mt-1.5 text-base leading-snug text-ink">Reply sent, delivery booked</p>
          </div>
        </div>
      </div>

      {/* The guardrail */}
      <p className="x-row flex items-center gap-3 px-4 py-3.5 text-sm text-ink-2 sm:px-6" {...on(DONE_BEAT + 1)}>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember text-surface-0">
          <UserRound className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        Not sure? It stops and asks a person first.
      </p>
    </div>
  );
}

export function AgentRun({ className }: { className?: string }) {
  return (
    <Scene steps={DONE_BEAT + 2} interval={1100} hold={3} className={className}>
      <Run />
    </Scene>
  );
}
