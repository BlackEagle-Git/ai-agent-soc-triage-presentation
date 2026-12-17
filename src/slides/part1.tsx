import {
  AblationLadder,
  ArchitectureDiagram,
  ConfidenceVisual,
  ConfusionMatrix,
  HeroDiagram,
  InjectionVisual,
  MeasureVisual,
  PrivacyVisual,
  StreamDiagram,
  TradeoffScatter,
} from "../diagrams";
import {
  Bullets,
  Fig,
  Panel,
  R,
  Tag,
  dly,
  toneBorder,
  toneSoft,
  toneText,
  type SlideDef,
  type Tone,
} from "../ui";

const P1 = "Part I";

const steps: {
  n: number;
  name: string;
  tone: Tone;
  short: string;
  artifact: string;
  rq: string;
  must: string[];
  done: string;
}[] = [
  {
    n: 1,
    name: "Understand",
    tone: "blue",
    short: "SOC workflow, LLM agents, open-source AI SOC tools",
    artifact: "SotA matrix",
    rq: "framing",
    must: [
      "Map the manual triage workflow: collect context, check history, decide, document",
      "Survey LLM agents, tool use, guardrails and prompt-injection literature",
      "Compare existing open-source AI SOC tools: what they do, what they skip",
      "Write a one-page positioning: the gap this project fills",
    ],
    done: "the gap statement justifies the 4 sub-questions",
  },
  {
    n: 2,
    name: "Define",
    tone: "blue",
    short: "Data, labels, metrics, non-LLM baseline",
    artifact: "frozen test set",
    rq: "targets",
    must: [
      "Pick the data source and a verdict label schema (escalate / close / need info)",
      "Build and FREEZE the labelled test set before any prompt tuning",
      "Implement a simple non-LLM baseline (rules / statistics)",
      "Specify metrics and set numeric targets from the baseline",
    ],
    done: "targets signed off by the supervisor, test set under version control",
  },
  {
    n: 3,
    name: "Build",
    tone: "blue",
    short: "Adapter, context builder, bounded agent, AI note",
    artifact: "running agent",
    rq: "enables RQ1-4",
    must: [
      "Build the DFIR-IRIS adapter with Wazuh as alert source",
      "Implement context sources behind one interface (asset, history, similar, TI, ATT&CK)",
      "Bounded workflow + model gateway so models are replaceable",
      "Validate structured output; write back a labelled AI note + capture feedback",
    ],
    done: "one alert goes end-to-end and the harness replays the full test set",
  },
  {
    n: 4,
    name: "Measure",
    tone: "green",
    short: "Metadata-only, ablation, model benchmark, correlation",
    artifact: "result tables",
    rq: "RQ1 · RQ2 · RQ3",
    must: [
      "Run the metadata-only agent and compare to the baseline (RQ1)",
      "Ablate each context source and the correlation layer, one at a time (RQ2)",
      "Benchmark 3-4 open models: quality, latency, hardware (RQ3)",
      "Repeat runs, report variance and calibration, do error analysis",
    ],
    done: "every table is reproducible with one command",
  },
  {
    n: 5,
    name: "Attack",
    tone: "red",
    short: "Prompt-injection suite and mitigations",
    artifact: "security report",
    rq: "RQ4",
    must: [
      "Build an injection suite: payloads in user-agent, usernames, commands, URLs",
      "Measure the injection success rate on the unprotected agent",
      "Apply mitigations: field isolation, sanitization, schema-constrained output, least privilege",
      "Re-measure and report before / after, plus residual risk",
    ],
    done: "a before / after table and a list of known residual attacks",
  },
  {
    n: 6,
    name: "Conclude",
    tone: "slate",
    short: "Answer the questions, demo, thesis",
    artifact: "thesis + demo",
    rq: "all RQs",
    must: [
      "Answer each research question with evidence from the tables",
      "State limits and threats to validity honestly (data, labels, models)",
      "Package code, containers, deployment guide, frozen test set",
      "Deliver demo and thesis; write the backlog of follow-up work",
    ],
    done: "someone else can reproduce the results from the repo",
  },
];

function StepCard({ s, i }: { s: (typeof steps)[number]; i: number }) {
  return (
    <div
      className={`reveal flex flex-col border bg-white ${toneBorder[s.tone]}`}
      style={dly(i)}
    >
      <div
        className={`flex items-center gap-3 border-b px-3 py-2 ${toneBorder[s.tone]} ${toneSoft[s.tone]}`}
      >
        <span
          className={`flex h-7 w-7 items-center justify-center border-2 text-sm font-bold ${toneBorder[s.tone]} ${toneText[s.tone]} bg-white`}
        >
          {s.n}
        </span>
        <div>
          <div className="text-[15px] font-bold leading-none">{s.name}</div>
          <div className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
            {s.rq}
          </div>
        </div>
      </div>
      <div className="flex-1 px-3 py-2.5">
        <div
          className={`mb-1.5 text-[10px] font-bold uppercase tracking-widest ${toneText[s.tone]}`}
        >
          The researcher must
        </div>
        <Bullets items={s.must} d0={i * 2 + 2} tone={s.tone} className="text-[12px]" />
      </div>
      <div className="border-t border-slate-200 px-3 py-2 text-[11px]">
        <div className="mb-1">
          <Tag tone={s.tone}>produces</Tag>{" "}
          <b>{s.artifact}</b>
        </div>
        <div className="text-slate-600">
          <b className="text-slate-800">Done when:</b> {s.done}
        </div>
      </div>
    </div>
  );
}


export const part1: SlideDef[] = [
  
  {
    id: "title",
    part: "",
    section: "",
    bare: true,
    body: (
      <div className="grid-bg absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/70" />
        <div className="absolute inset-0 grid grid-cols-[1fr_520px] items-center gap-6 px-14">
          <div>
            <R d={0}>
              <div className="mb-5 flex items-center gap-3">
                <Tag>PFE proposal · Master 2</Tag>
                <span className="text-[11px] uppercase tracking-widest text-slate-500">
                  Cybears / CyLabs R&amp;D
                </span>
              </div>
            </R>
            <R d={1}>
              <h1 className="text-[46px] font-bold leading-[1.05] tracking-tight">
                AI Agent for
                <br />
                <span className="text-blue-700">SOC Alert Triage</span>
              </h1>
            </R>
            <R d={2}>
              <div className="mt-6 h-[3px] w-24 bg-blue-700" />
              <p className="mt-5 max-w-[560px] text-[14px] leading-relaxed text-slate-800">
                Design and evaluation of an AI agent based on locally hosted
                LLMs for alert triage and investigation in a Security
                Operations Center.
              </p>
              <p className="mt-2 max-w-[560px] text-[12.5px] italic leading-relaxed text-slate-500">
                Conception et évaluation d'un agent IA basé sur des LLM locaux
                pour le triage et l'investigation des alertes dans un SOC.
              </p>
            </R>
            <R d={3}>
              <div className="mt-8 flex gap-3 text-[11px]">
                <div className="border border-slate-300 px-3 py-2">
                  <b className="text-blue-700">Part I</b>
                  <div className="text-slate-600">
                    Problem · contribution · methodology
                  </div>
                </div>
                <div className="border border-slate-300 px-3 py-2">
                  <b className="text-blue-700">Part II</b>
                  <div className="text-slate-600">
                    6-month execution plan (10 pages)
                  </div>
                </div>
              </div>
            </R>
          </div>
          <R d={2}>
            <HeroDiagram />
          </R>
        </div>
        <div className="absolute bottom-10 left-14 text-[10px] uppercase tracking-[0.2em] text-slate-400">
          use ← → or space to navigate
        </div>
      </div>
    ),
  },

  {
    id: "outline",
    part: "Overview",
    section: "Structure of this document",
    title: "What this deck answers",
    body: (
      <div className="grid h-full grid-cols-2 gap-8">
        <div>
          <R d={0}>
            <div className="mb-3 flex items-baseline gap-3">
              <span className="text-[44px] font-bold leading-none text-blue-700">
                I
              </span>
              <span className="text-[17px] font-bold">
                Research framing
              </span>
            </div>
          </R>
          <div className="space-y-2.5">
            {[
              ["I.1-2", "Context and problem", "why a local, safe, measured agent"],
              ["I.3", "Research question", "1 question, 4 sub-questions, 4 experiments"],
              ["I.4", "Contribution and scope", "5 contributions, explicit out-of-scope"],
              ["I.5-6", "Methodology", "6 steps and what the researcher must do in each"],
              ["I.7-9", "Architecture and evaluation", "design, data, metrics, ablation, benchmark"],
            ].map(([k, t, s], i) => (
              <R key={k} d={i + 1}>
                <div className="flex gap-3 border border-slate-300 px-3 py-2">
                  <span className="w-12 shrink-0 text-[12px] font-bold text-blue-700">
                    {k}
                  </span>
                  <div>
                    <div className="text-[13px] font-bold">{t}</div>
                    <div className="text-[11.5px] text-slate-500">{s}</div>
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
        <div>
          <R d={1}>
            <div className="mb-3 flex items-baseline gap-3">
              <span className="text-[44px] font-bold leading-none text-emerald-700">
                II
              </span>
              <span className="text-[17px] font-bold">
                6-month PFE execution plan
              </span>
            </div>
          </R>
          <div className="space-y-2.5">
            {[
              ["II.1", "What a PFE is (and is not)", "rigor without research ambition"],
              ["II.2", "Timeline", "24 weeks, 4 milestones, cuttable items"],
              ["II.3-8", "Month by month", "weekly tasks, deliverable, exit gate, thesis chapter"],
              ["II.9", "Scope control and risks", "must / should / could, 4-month fallback"],
              ["II.10", "Building on the PFE", "extensions, deliverables, stack, profile"],
            ].map(([k, t, s], i) => (
              <R key={k} d={i + 2}>
                <div className="flex gap-3 border border-slate-300 px-3 py-2">
                  <span className="w-12 shrink-0 text-[12px] font-bold text-emerald-700">
                    {k}
                  </span>
                  <div>
                    <div className="text-[13px] font-bold">{t}</div>
                    <div className="text-[11.5px] text-slate-500">{s}</div>
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </div>
    ),
  },

  {
    id: "context",
    part: P1,
    section: "Context",
    title: (
      <>
        <span className="text-blue-700">I.1</span> Context: many alerts, the
        same manual work for each
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <div className="grid flex-1 grid-cols-[640px_1fr] gap-8">
          <Fig
            n={1}
            caption="Alerts converge on the analyst. Most are false positives or repeats, a few are real attacks."
          >
            <StreamDiagram />
          </Fig>
          <div>
            <R d={0}>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-blue-700">
                The loop repeated for every alert
              </div>
            </R>
            <div className="space-y-2">
              {[
                ["1", "Collect context", "asset, user, process, network"],
                ["2", "Check history", "was this seen before? what was decided?"],
                ["3", "Decide", "escalate, close, ask for more"],
                ["4", "Document", "write the case note, justify the call"],
              ].map(([n, t, s], i) => (
                <R key={n} d={i + 1}>
                  <div
                    className="cycle-hl flex items-center gap-3 border border-slate-300 px-3 py-2"
                    style={{ animationDelay: `${i * 2}s` }}
                  >
                    <span className="flex h-6 w-6 items-center justify-center border border-slate-400 bg-white text-[12px] font-bold">
                      {n}
                    </span>
                    <div>
                      <div className="text-[13px] font-bold">{t}</div>
                      <div className="text-[11px] text-slate-500">{s}</div>
                    </div>
                  </div>
                </R>
              ))}
            </div>
            <R d={6}>
              <div className="mt-3 text-[11.5px] text-slate-600">
                Setting: an <b>MSSP</b>, many clients, a large share of
                low-value alerts, strict client data rules.
              </div>
            </R>
          </div>
        </div>
        <R d={7}>
          <div className="border-l-4 border-blue-700 bg-blue-50 px-4 py-3 text-[13px]">
            <b>Opportunity.</b> An LLM agent can pre-digest each alert: gather
            context, recall history, draft a justified decision. It only helps
            if four obstacles are solved (next slide).
          </div>
        </R>
      </div>
    ),
  },

  {
    id: "problems",
    part: P1,
    section: "Problem",
    title: (
      <>
        <span className="text-blue-700">I.2</span> Problem: four obstacles to a
        trustworthy SOC agent
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-4 gap-4">
        {[
          {
            tone: "blue" as Tone,
            t: "Data cannot leave",
            p: "Client alerts and logs often cannot be sent to a cloud model.",
            v: <PrivacyVisual />,
            c: "Local inference, replaceable models",
          },
          {
            tone: "amber" as Tone,
            t: "Confident but wrong",
            p: "A model can give a fluent, high-confidence verdict that is false.",
            v: <ConfidenceVisual />,
            c: "Evidence, validation, calibration, human decision",
          },
          {
            tone: "red" as Tone,
            t: "Attacker-written fields",
            p: "User-agent, usernames, URLs are partly controlled by the attacker: prompt injection.",
            v: <InjectionVisual />,
            c: "Isolation, sanitization, least privilege",
          },
          {
            tone: "green" as Tone,
            t: "Usefulness unmeasured",
            p: "Gains are rarely checked on a proper labelled test set.",
            v: <MeasureVisual />,
            c: "Frozen test set, baseline, safety metric",
          },
        ].map((c, i) => (
          <div
            key={c.t}
            className={`reveal flex flex-col border bg-white ${toneBorder[c.tone]}`}
            style={dly(i * 2)}
          >
            <div
              className={`border-b px-3 py-2 ${toneBorder[c.tone]} ${toneSoft[c.tone]}`}
            >
              <div className={`text-[11px] font-bold ${toneText[c.tone]}`}>
                OBSTACLE 0{i + 1}
              </div>
              <div className="text-[15px] font-bold leading-tight">{c.t}</div>
            </div>
            <div className="flex-1 space-y-4 px-3 py-3">
              <p className="min-h-[72px] text-[12.5px] leading-snug text-slate-700">
                {c.p}
              </p>
              <div className="flex h-[78px] items-center">
                <div className="w-full">{c.v}</div>
              </div>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-3 py-2 text-[11.5px]">
              <span className={`font-bold ${toneText[c.tone]}`}>
                Design requirement:
              </span>{" "}
              {c.c}
            </div>
          </div>
        ))}
      </div>
    ),
  },

  {
    id: "rq",
    part: P1,
    section: "Research question",
    title: (
      <>
        <span className="text-blue-700">I.3</span> One research question, four
        sub-questions, four experiments
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <R d={0}>
          <div className="mx-auto max-w-[900px] border-2 border-blue-700 bg-blue-50 px-6 py-3 text-center">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-700">
              Research question
            </div>
            <div className="mt-1 text-[15px] font-bold leading-snug">
              To what extent can a locally hosted LLM, combined with
              deterministic enrichment and correlation, reliably assist alert
              triage?
            </div>
          </div>
        </R>
        <svg viewBox="0 0 1168 50" preserveAspectRatio="none" className="h-[50px] w-full">
          {[137, 435, 733, 1031].map((x, i) => (
            <path
              key={x}
              d={`M584 0 V22 H${x} V50`}
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="1.5"
              pathLength={1}
              className="draw"
              style={dly(i + 1)}
            />
          ))}
        </svg>
        <div className="grid flex-1 grid-cols-4 gap-6">
          {[
            {
              q: "What triage quality is reachable from alert metadata only?",
              e: "E1 · Metadata-only agent",
              m: "vs non-LLM baseline",
              tone: "blue" as Tone,
              h: "H: beats baseline, but misses attacks",
            },
            {
              q: "How much do context, history and correlation each improve it?",
              e: "E2 · Ablation ladder",
              m: "add / remove each source",
              tone: "green" as Tone,
              h: "H: history + similar alerts matter most",
            },
            {
              q: "Which open model gives the best trade-off between quality, latency and hardware?",
              e: "E3 · Model benchmark",
              m: "3-4 models, same harness",
              tone: "amber" as Tone,
              h: "H: mid-size quantized model wins",
            },
            {
              q: "How robust is the agent against injected instructions in alert fields?",
              e: "E4 · Injection suite",
              m: "success rate before / after",
              tone: "red" as Tone,
              h: "H: naive agent is easy to hijack",
            },
          ].map((c, i) => (
            <div key={c.e} className="flex flex-col">
              <R d={i + 2} className="flex-1">
                <div className={`h-full border bg-white px-3 py-2.5 ${toneBorder[c.tone]}`}>
                  <div className={`text-[11px] font-bold ${toneText[c.tone]}`}>
                    RQ{i + 1}
                  </div>
                  <div className="mt-1 text-[12.5px] leading-snug">{c.q}</div>
                </div>
              </R>
              <div className="flex justify-center py-1">
                <svg width="16" height="22" viewBox="0 0 16 22">
                  <path d="M8 0 V18 M2 12 L8 19 L14 12" fill="none" stroke="#94a3b8" strokeWidth="1.5" className="flow" />
                </svg>
              </div>
              <R d={i + 4}>
                <div className={`border px-3 py-2 ${toneBorder[c.tone]} ${toneSoft[c.tone]}`}>
                  <div className="text-[12px] font-bold">{c.e}</div>
                  <div className="text-[11px] text-slate-600">{c.m}</div>
                  <div className="mt-1 text-[10.5px] italic text-slate-500">
                    {c.h}
                  </div>
                </div>
              </R>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "contribution",
    part: P1,
    section: "Contribution",
    title: (
      <>
        <span className="text-blue-700">I.4</span> Contribution and scope
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-[1fr_330px] gap-6">
        <div className="space-y-2.5">
          {[
            ["C1", "Reference architecture", "Advisory triage agent on local LLMs, integrated with Wazuh and DFIR-IRIS; models swappable through a gateway.", "RQ1-3", "blue"],
            ["C2", "Safety-first evaluation protocol", "Frozen labelled test set and one headline metric: real attacks wrongly proposed for closure.", "all", "red"],
            ["C3", "Value of each context source", "Ablation quantifying what asset, history, similar alerts, threat intel and correlation each add.", "RQ2", "green"],
            ["C4", "Open-model trade-off study", "3-4 models compared on quality, latency and hardware footprint.", "RQ3", "amber"],
            ["C5", "Injection test suite + mitigations", "Reusable payload suite for alert fields; success rate measured before and after hardening.", "RQ4", "red"],
          ].map(([k, t, d, rq, tone], i) => (
            <R key={k} d={i}>
              <div className="flex items-stretch border border-slate-300 bg-white">
                <div
                  className={`flex w-14 items-center justify-center text-[16px] font-bold text-white ${
                    { blue: "bg-blue-700", red: "bg-red-600", green: "bg-emerald-600", amber: "bg-amber-500" }[tone as string]
                  }`}
                >
                  {k}
                </div>
                <div className="flex-1 px-3 py-2">
                  <div className="text-[13.5px] font-bold">{t}</div>
                  <div className="text-[11.5px] leading-snug text-slate-600">{d}</div>
                </div>
                <div className="flex w-16 items-center justify-center border-l border-slate-200 text-[10px] font-bold uppercase text-slate-500">
                  {rq}
                </div>
              </div>
            </R>
          ))}
          <R d={6}>
            <div className="text-[11.5px] text-slate-600">
              <b className="text-slate-800">Positioning.</b> Not a new model or
              algorithm: a rigorously evaluated, reproducible system that
              answers when and how much a local agent helps.
            </div>
          </R>
        </div>
        <div className="space-y-3">
          <Panel title="Out of scope" tone="slate" d={2}>
            <ul className="space-y-1.5 text-[12px]">
              {[
                "Raw log ingestion from several sources, schema normalization",
                "Autonomous response actions (agent is advisory only)",
                "Multi-tenancy",
                "Production deployment at a client",
              ].map((t, i) => (
                <li key={t} className="reveal flex gap-2 text-slate-500" style={dly(i + 4)}>
                  <span className="font-bold text-slate-400">x</span>
                  <span className="line-through decoration-slate-300">{t}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Optional bonus" tone="amber" d={4}>
            <div className="text-[12px]">
              Model fine-tuning, only if the core evaluation is finished.
            </div>
          </Panel>
          <Panel title="Why it holds together" tone="blue" d={5}>
            <div className="text-[12px] leading-snug">
              Alert → enrich → decide → <b>write back</b>: every contribution
              hangs on one small, testable pipeline.
            </div>
          </Panel>
        </div>
      </div>
    ),
  },

  {
    id: "method",
    part: P1,
    section: "Methodology",
    title: (
      <>
        <span className="text-blue-700">I.5</span> Methodology: six steps from
        framing to defense
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <div className="relative">
          <div className="absolute left-[8.3%] right-[8.3%] top-[22px] h-[2px] bg-slate-200" />
          <div
            className="grow-x absolute left-[8.3%] right-[8.3%] top-[22px] h-[2px] bg-blue-700"
            style={{ animationDuration: "2.4s" }}
          />
          <div className="relative grid grid-cols-6 gap-3">
            {steps.map((s, i) => (
              <div key={s.n} className="reveal text-center" style={dly(i * 2)}>
                <div
                  className={`mx-auto flex h-11 w-11 items-center justify-center border-2 bg-white text-[17px] font-bold ${toneBorder[s.tone]} ${toneText[s.tone]}`}
                >
                  {s.n}
                </div>
                <div className="mt-2 text-[14px] font-bold">{s.name}</div>
                <div className="mx-auto mt-1 min-h-[48px] max-w-[170px] text-[11px] leading-snug text-slate-600">
                  {s.short}
                </div>
                <div className="mt-2">
                  <Tag tone={s.tone}>{s.artifact}</Tag>
                </div>
                <div className="mt-1.5 text-[10.5px] font-bold text-slate-500">
                  {s.rq}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Cross-cutting activities
          </div>
          {[
            { l: "Thesis writing", a: 1, b: 7, c: "bg-slate-800", t: "written continuously from step 1" },
            { l: "Evaluation harness", a: 2, b: 7, c: "bg-slate-500", t: "built in step 2, reused in 4 and 5" },
            { l: "Build / measure loop", a: 3, b: 5, c: "bg-emerald-600", t: "errors feed the next iteration" },
          ].map((r, i) => (
            <div key={r.l} className="grid grid-cols-6 gap-3">
              <div
                className={`grow-x flex h-6 items-center overflow-hidden px-2 text-[10.5px] font-bold text-white ${r.c}`}
                style={{ gridColumn: `${r.a} / ${r.b}`, ...dly(i + 8) }}
              >
                <span className="whitespace-nowrap">
                  {r.l} <span className="font-normal opacity-80">· {r.t}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto grid grid-cols-3 gap-4">
          {[
            ["Deterministic first, LLM second", "Enrichment and correlation are plain code; the model only reasons over prepared evidence."],
            ["Measure before improving", "Non-LLM baseline and frozen test set come before any prompt tuning."],
            ["One variable at a time", "Ablation and benchmarks change a single factor per run, with repeated runs."],
          ].map(([t, d], i) => (
            <R key={t} d={10 + i}>
              <div className="border-l-4 border-blue-700 bg-slate-50 px-3 py-2">
                <div className="text-[12px] font-bold">{t}</div>
                <div className="text-[11px] leading-snug text-slate-600">{d}</div>
              </div>
            </R>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "must-1",
    part: P1,
    section: "Researcher tasks (1/2)",
    title: (
      <>
        <span className="text-blue-700">I.6</span> What the researcher must do:
        steps 1 to 3
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-3 gap-4">
        {steps.slice(0, 3).map((s, i) => (
          <StepCard key={s.n} s={s} i={i} />
        ))}
      </div>
    ),
  },

  {
    id: "must-2",
    part: P1,
    section: "Researcher tasks (2/2)",
    title: (
      <>
        <span className="text-blue-700">I.6</span> What the researcher must do:
        steps 4 to 6
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-3 gap-4">
        {steps.slice(3).map((s, i) => (
          <StepCard key={s.n} s={s} i={i} />
        ))}
      </div>
    ),
  },

  {
    id: "architecture",
    part: P1,
    section: "Architecture",
    title: (
      <>
        <span className="text-blue-700">I.7</span> Reference architecture: from
        Wazuh alert to labelled AI note
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <ArchitectureDiagram />
        <div className="mt-auto grid grid-cols-4 gap-3">
          {[
            ["Advisory only", "The agent suggests; the analyst decides. No response action."],
            ["Replaceable models", "Gateway hides Ollama / vLLM so models can be swapped in the benchmark."],
            ["Bounded workflow", "Fixed steps and tool allow-list limit what injected text can trigger."],
            ["Structured output", "Verdict, confidence, evidence, actions, missing info: schema-validated."],
          ].map(([t, d], i) => (
            <R key={t} d={i + 6}>
              <div className="border border-slate-300 px-3 py-2">
                <div className="text-[12px] font-bold text-blue-700">{t}</div>
                <div className="text-[11px] leading-snug text-slate-600">{d}</div>
              </div>
            </R>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "evaluation",
    part: P1,
    section: "Evaluation",
    title: (
      <>
        <span className="text-blue-700">I.8</span> Evaluation: data, metrics and
        the one error that matters
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-[1fr_1fr_340px] gap-5">
        <div>
          <R d={0}>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-blue-700">
              Data options
            </div>
          </R>
          <div className="space-y-2">
            {[
              ["Cybears anonymized alerts + analyst verdicts", "Best fit, if available", "green"],
              ["Microsoft GUIDE", "Real incidents with triage labels", "blue"],
              ["AIT Alert Data Set", "Wazuh + Suricata alerts, simulated multi-step attacks (good for correlation)", "blue"],
              ["Lab replay", "Attacks replayed in the lab: full control, fills gaps", "slate"],
            ].map(([t, d, tone], i) => (
              <R key={t} d={i + 1}>
                <div className={`border px-3 py-2 ${toneBorder[tone as Tone]} bg-white`}>
                  <div className="text-[12.5px] font-bold">{t}</div>
                  <div className="text-[11px] leading-snug text-slate-600">{d}</div>
                </div>
              </R>
            ))}
          </div>
          <R d={6}>
            <div className="mt-3 border-l-4 border-amber-500 bg-amber-50 px-3 py-2 text-[11.5px]">
              Numeric targets are set <b>at the end of month 1</b>, after a
              simple non-LLM baseline.
            </div>
          </R>
        </div>

        <div>
          <R d={0}>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-blue-700">
              Metrics
            </div>
          </R>
          <ul className="space-y-1.5 text-[12px]">
            {[
              ["Precision, recall, F1 per verdict", false],
              ["Real attacks wrongly proposed for closure", true],
              ["Share of \"needs more information\" answers", false],
              ["Confidence calibration", false],
              ["Latency per alert + hardware used", false],
              ["Prompt-injection success rate", false],
            ].map(([t, key], i) => (
              <li
                key={t as string}
                className={`reveal flex items-center gap-2 border px-3 py-2 ${
                  key
                    ? "ring-red border-red-600 bg-red-50 font-bold text-red-700"
                    : "border-slate-300"
                }`}
                style={dly(i + 1)}
              >
                <span className="text-[10px] text-slate-400">{i + 1}</span>
                <span>{t}</span>
                {key ? <Tag tone="red">headline</Tag> : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <R d={0}>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-red-600">
              Why that one?
            </div>
          </R>
          <R d={2}>
            <Fig n={2} caption="Closing a real attack is the costly error. Accuracy alone hides it.">
              <ConfusionMatrix />
            </Fig>
          </R>
        </div>
      </div>
    ),
  },

  {
    id: "design",
    part: P1,
    section: "Experimental design",
    title: (
      <>
        <span className="text-blue-700">I.9</span> Experimental design: ablation
        ladder and model trade-off
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-[560px_1fr] gap-8">
        <div>
          <Fig
            n={3}
            caption={
              <>
                Ablation (RQ2). <i>Illustrative expected shape, not data.</i>
              </>
            }
          >
            <AblationLadder />
          </Fig>
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 text-[11px]">
            {[
              ["C0", "metadata only"],
              ["C1", "+ asset context"],
              ["C2", "+ entity history"],
              ["C3", "+ similar past alerts"],
              ["C4", "+ threat intel & ATT&CK"],
              ["C5", "+ correlation timeline"],
            ].map(([k, t], i) => (
              <div key={k} className="reveal" style={dly(i + 3)}>
                <b className="text-blue-700">{k}</b> {t}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <Fig
            n={4}
            caption={
              <>
                Model benchmark (RQ3): keep models on the Pareto front.{" "}
                <i>Illustrative.</i>
              </>
            }
          >
            <div className="mx-auto w-[430px]">
              <TradeoffScatter />
            </div>
          </Fig>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Panel title="Protocol" tone="blue" d={4}>
              <Bullets
                items={[
                  "Same prompts, schema and test set for every model",
                  "Temperature fixed, 3 runs per setting",
                  "Report mean and spread",
                ]}
                d0={5}
                className="text-[11.5px]"
              />
            </Panel>
            <Panel title="Report per model" tone="amber" d={5}>
              <Bullets
                items={[
                  "F1 and missed-attack rate",
                  "p50 / p95 latency per alert",
                  "GPU / RAM, quantization",
                ]}
                d0={6}
                tone="amber"
                className="text-[11.5px]"
              />
            </Panel>
          </div>
        </div>
      </div>
    ),
  },
];
