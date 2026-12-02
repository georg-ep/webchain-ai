"use client";

import { Glyph, type GlyphKind } from "@/components/explainers/glyph";
import { C, Caption, Packet, Pill, Wire } from "@/components/explainers/kit";
import { Scene, useStep } from "@/components/explainers/scene";
import { SparkOrb } from "@/components/explainers/spark-orb";

/*
 * Home hero: what we build, in one picture. Your stack feeds an agent, the
 * agent thinks, and results come out the other side: answers, actions and,
 * when it isn't sure, a person to review.
 *
 * One upright drawing for every screen size. Work never stops moving: dots
 * run down the wires, the orb turns and a marker circles it while the label
 * underneath names what the agent is doing.
 *
 * Beats: 0 waiting · 1 stack connects, Reading · 2 Reasoning · 3 Checking ·
 * 4 Answers · 5 Actions · 6 Review.
 */

const [CX, CY, ORB, RING] = [200, 236, 50, 76];

const INPUTS: { x: number; glyph: GlyphKind; label: string; wire: string }[] = [
  { x: 64, glyph: "sheet", label: "Data", wire: "M64 76 C64 130 128 140 151 178" },
  { x: 200, glyph: "code", label: "APIs", wire: "M200 76 V160" },
  { x: 336, glyph: "doc", label: "Docs", wire: "M336 76 C336 130 272 140 249 178" },
];

const OUTPUTS: {
  x: number;
  glyph: GlyphKind | "person";
  label: string;
  note: string;
  wire: string;
  tone: string;
}[] = [
  { x: 64, glyph: "chat", label: "Answers", note: "for your users", wire: "M151 294 C128 332 64 342 64 400", tone: C.ink },
  { x: 200, glyph: "check", label: "Actions", note: "in your tools", wire: "M200 324 V400", tone: C.ink },
  { x: 336, glyph: "person", label: "Review", note: "when unsure", wire: "M249 294 C272 332 336 342 336 400", tone: C.ember },
];

const FIRST_OUTPUT_BEAT = 4;

/** What the agent is doing on each beat. */
const THOUGHT = ["Your agent", "Reading", "Reasoning", "Checking", "Acting", "Acting", "Acting"];
const THOUGHTS = [...new Set(THOUGHT)];

function Icon({ kind, x, y, stroke }: { kind: GlyphKind | "person"; x: number; y: number; stroke: string }) {
  if (kind !== "person") return <Glyph kind={kind} x={x} y={y} stroke={stroke} />;
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={stroke} strokeWidth="1.25" strokeLinecap="round">
      <circle cx="8" cy="5" r="3" />
      <path d="M2.5 14.5a5.5 5.5 0 0 1 11 0" />
    </g>
  );
}

/**
 * A labelled chip. Paper and grey while waiting; once lit it takes an ink
 * outline, or fills with `fill` when one is given.
 */
function Chip({
  x,
  y,
  glyph,
  label,
  lit,
  fill,
}: {
  x: number;
  y: number;
  glyph: GlyphKind | "person";
  label: string;
  lit: boolean;
  fill?: string;
}) {
  const [w, h] = [112, 40];
  const left = x - w / 2;
  const top = y - h / 2;
  // Icon and label centred together.
  const start = x - (16 + 8 + label.length * 7.4) / 2;
  const face = (fg: string) => (
    <>
      <Icon kind={glyph} x={start} y={y - 8} stroke={fg} />
      <text x={start + 24} y={y + 5} fontSize="14" fill={fg}>
        {label}
      </text>
    </>
  );
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} rx={h / 2} fill={C.paper} stroke={C.lineStrong} />
      {face(C.ink4)}
      <g className="x-fade" data-on={lit}>
        <rect x={left} y={top} width={w} height={h} rx={h / 2} fill={fill ?? C.paper} stroke={fill ?? C.ink} />
        {face(fill ? C.paper : C.ink)}
      </g>
    </g>
  );
}

function Core() {
  const step = useStep();
  const connected = step >= 1;
  const thinking = step >= 1 && step < FIRST_OUTPUT_BEAT;

  return (
    <svg viewBox="0 0 400 472" aria-hidden>
      <Caption x={CX} y={16} anchor="middle" size={10}>
        Your stack
      </Caption>

      {/* In: the stack feeds the agent */}
      {INPUTS.map(({ wire, label }, i) => (
        <g key={label}>
          <Wire d={wire} on={connected} />
          <g className="x-fade" data-on={connected}>
            <Packet path={wire} dur={1.8} phase={i * 0.6} r={3} />
          </g>
        </g>
      ))}

      {/* Out: results leave as each one lands */}
      {OUTPUTS.map(({ wire, label, tone }, i) => {
        const lit = step >= FIRST_OUTPUT_BEAT + i;
        return (
          <g key={label}>
            <Wire d={wire} on={lit} tone={tone === C.ember ? C.ember : C.ink4} />
            <g className="x-fade" data-on={lit}>
              <Packet path={wire} dur={1.8} phase={i * 0.6} r={3} tone={tone === C.ember ? C.ember : C.violet} />
            </g>
          </g>
        );
      })}

      {/* The agent, thinking */}
      <circle cx={CX} cy={CY} r={RING} fill={C.paper} stroke={C.line} strokeWidth="1.5" />
      <circle cx={CX} cy={CY} r={RING} fill="none" stroke={C.ink4} strokeWidth="1.25" className="x-flow" />
      <g className="x-fade" data-on={thinking}>
        <circle cx={CX} cy={CY} r={ORB} fill="none" stroke={C.violet} strokeWidth="1" className="x-ping" />
      </g>
      <SparkOrb cx={CX} cy={CY} r={ORB} />
      <g
        data-on
        className="x-move"
        style={
          {
            transformBox: "view-box",
            transformOrigin: `${CX}px ${CY}px`,
            "--rot": `${step * 120 + 60}deg`,
            "--dur": "1s",
            "--ease": "cubic-bezier(0.65, 0, 0.35, 1)",
          } as React.CSSProperties
        }
      >
        <circle cx={CX} cy={CY - RING} r="10" fill={C.violet} opacity="0.14" />
        <circle cx={CX} cy={CY - RING} r="4.5" fill={C.violet} />
      </g>
      {THOUGHTS.map((label) => (
        <Pill
          key={label}
          x={CX}
          y={CY + RING - 12}
          w={112}
          h={24}
          size={9.5}
          align="middle"
          label={label}
          className="x-fade"
          on={THOUGHT[step] === label}
        />
      ))}

      {INPUTS.map(({ x, glyph, label }) => (
        <Chip key={label} x={x} y={56} glyph={glyph} label={label} lit={connected} />
      ))}

      {OUTPUTS.map(({ x, glyph, label, note, tone }, i) => (
        <g key={label}>
          <Chip x={x} y={420} glyph={glyph} label={label} lit={step >= FIRST_OUTPUT_BEAT + i} fill={tone} />
          <Caption x={x} y={460} anchor="middle" size={9}>
            {note}
          </Caption>
        </g>
      ))}
    </svg>
  );
}

export function AgentCore({ className }: { className?: string }) {
  return (
    <Scene
      steps={FIRST_OUTPUT_BEAT + OUTPUTS.length}
      interval={1200}
      hold={3}
      className={className}
      label="Diagram: your data, APIs and documents feed an AI agent. It reads, reasons and checks, then delivers answers for your users, actions in your tools and, when it is unsure, a review by a person."
    >
      <Core />
    </Scene>
  );
}
