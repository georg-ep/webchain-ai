"use client";

import { Scene, useStep } from "@/components/explainers/scene";
import { OrbMark } from "@/components/explainers/spark-orb";
import { cn } from "@/lib/utils";
import { Bug, Check, UserRound } from "lucide-react";

/*
 * Home hero: what an AI agent does, as one job from start to finish. A bug
 * report comes in, the agent reads it, decides and acts, and the fix is ready
 * for an engineer to approve.
 *
 * Every row is on the card from the start, so nothing sits empty: the steps
 * wait greyed out, light up in turn and tick themselves off. Real text rather
 * than a drawing, so it reads the same on a phone and a crawler can see it.
 *
 * Beats: 0 waiting · 1 Reads · 2 Decides · 3 Acts · 4 Done.
 */

const STEPS = [
  { verb: "Reads", detail: "the report, the logs and the code" },
  { verb: "Decides", detail: "it's a currency rounding bug" },
  { verb: "Acts", detail: "writes the fix, opens a pull request" },
] as const;

const FIRST_STEP_BEAT = 1;
const DONE_BEAT = FIRST_STEP_BEAT + STEPS.length;

const LABEL = "font-mono text-[10px] uppercase tracking-[0.22em] text-ink-4";
const EASE = "transition-[color,background-color,border-color,opacity] duration-500";

function Run() {
  const step = useStep();
  const done = step >= DONE_BEAT;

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
        <div className="flex items-start gap-4 px-5 py-5 sm:px-7">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-1 text-ink-2">
            <Bug className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <div className="min-w-0">
            <p className={LABEL}>Comes in</p>
            <p className="mt-1.5 text-base leading-snug text-ink">
              &ldquo;Checkout fails for some EU cards&rdquo;
            </p>
            <p className="mt-1 text-[13px] text-ink-3">Bug report</p>
          </div>
        </div>

        {/* The agent works through it */}
        <div className="border-t border-line bg-surface-1/70 px-5 py-5 sm:px-7">
          <div className="flex items-center gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center">
              <OrbMark size={52} className="mt-1.5" />
            </span>
            <p className={LABEL}>Your agent</p>
          </div>
          <ol className="mt-4 space-y-3.5 pl-[3.25rem]">
            {STEPS.map(({ verb, detail }, i) => {
              const beat = FIRST_STEP_BEAT + i;
              const active = step === beat;
              const finished = step > beat;
              return (
                <li key={verb} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                      EASE,
                      finished
                        ? "border-signal bg-signal text-surface-0"
                        : active
                          ? "border-signal text-signal"
                          : "border-line-strong text-transparent",
                    )}
                  >
                    {finished ? (
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    ) : (
                      <span className={cn("h-1.5 w-1.5 rounded-full bg-current", active && "animate-pulse")} />
                    )}
                  </span>
                  <span className={cn("text-[15px] leading-snug", EASE, !active && !finished && "opacity-40")}>
                    <span className="font-medium text-ink">{verb}</span>{" "}
                    <span className="text-ink-3">{detail}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Done */}
        <div className="flex items-center gap-4 border-t border-line px-5 py-5 sm:px-7">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
              EASE,
              done ? "border-ink bg-ink text-surface-0" : "border-line-strong text-ink-4",
            )}
          >
            <Check className="h-4 w-4" strokeWidth={2} />
          </span>
          <div className={cn("min-w-0", EASE, !done && "opacity-40")}>
            <p className={LABEL}>Done</p>
            <p className="mt-1.5 text-base leading-snug text-ink">Fix ready for review, reporter updated</p>
          </div>
        </div>
      </div>

      {/* The guardrail */}
      <p className="flex items-center gap-3 px-4 py-3.5 text-sm text-ink-2 sm:px-6">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember text-surface-0">
          <UserRound className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        Nothing ships until an engineer approves it.
      </p>
    </div>
  );
}

export function AgentRun({ className }: { className?: string }) {
  return (
    <Scene steps={DONE_BEAT + 1} interval={1200} hold={3} className={className}>
      <Run />
    </Scene>
  );
}
