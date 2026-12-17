import { Gantt } from "../diagrams";
import {
  Bullets,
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

const P2 = "Part II";

type Month = {
  m: number;
  name: string;
  tone: Tone;
  goal: string;
  weeks: { t: string; items: string[] }[];
  deliver: string[];
  gate: string;
  thesis: string;
  milestone?: string;
};

const monthNames = ["Foundations", "Core agent", "Memory & feedback", "Correlation & benchmark", "Ablation & security", "Consolidation"];

function MonthStrip({ m, tone }: { m: number; tone: Tone }) {
  return (
    <div className="flex items-center gap-1.5">
      {monthNames.map((n, i) => {
        const cur = i + 1 === m;
        const past = i + 1 < m;
        return (
          <div key={n} className="flex-1">
            <div className="h-1.5 w-full bg-slate-100">
              <div
                className={`grow-x h-full ${
                  cur ? "bg-blue-700" : past ? "bg-slate-400" : "bg-transparent"
                }`}
                style={dly(i)}
              />
            </div>
            <div
              className={`mt-1 truncate text-[10px] ${
                cur ? `font-bold ${toneText[tone]}` : "text-slate-400"
              }`}
            >
              M{i + 1} {n}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function monthSlide(d: Month, idx: number): SlideDef {
  return {
    id: `month-${d.m}`,
    part: P2,
    section: `Month ${d.m} of 6`,
    title: (
      <>
        <span className="text-emerald-700">II.{idx}</span> Month {d.m}: {d.name}
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <MonthStrip m={d.m} tone={d.tone} />
        <R d={1}>
          <div className="mt-3 flex items-start gap-3 text-[13px]">
            <Tag tone={d.tone}>goal</Tag>
            <span className="leading-snug">{d.goal}</span>
          </div>
        </R>
        <div className="mt-3 grid flex-1 grid-cols-4 gap-3">
          {d.weeks.map((w, i) => (
            <div
              key={w.t}
              className="reveal flex flex-col border border-slate-300 bg-white"
              style={dly(i + 2)}
            >
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-1.5">
                <span className="text-[11px] font-bold text-blue-700">
                  W{(d.m - 1) * 4 + i + 1}
                </span>
                <span className="text-[12.5px] font-bold leading-tight">{w.t}</span>
              </div>
              <div className="px-3 py-2.5">
                <Bullets items={w.items} d0={i * 3 + 4} className="text-[11.5px]" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-[1.2fr_1fr_1fr] gap-3">
          <Panel title="Deliverables" tone="blue" d={9}>
            <Bullets items={d.deliver} d0={10} className="text-[11.5px]" />
          </Panel>
          <Panel title="Exit gate (go / no-go)" tone="red" d={10}>
            <div className="text-[11.5px] leading-snug">
              {d.milestone && (
                <div className="mb-1">
                  <Tag tone="red">milestone</Tag> <b>{d.milestone}</b>
                </div>
              )}
              {d.gate}
            </div>
          </Panel>
          <Panel title="Thesis, this month" tone="green" d={11}>
            <div className="text-[11.5px] leading-snug">{d.thesis}</div>
          </Panel>
        </div>
      </div>
    ),
  };
}

const months: Month[] = [
  {
    m: 1,
    name: "Foundations",
    tone: "blue",
    goal: "Understand the field, build the lab, freeze the test set, get a baseline. No agent code yet beyond a skeleton.",
    weeks: [
      {
        t: "State of the art",
        items: [
          "Review 15-20 papers/tools: LLM agents, SOC automation, injection",
          "Compare open-source AI SOC tools in a matrix",
          "Map triage workflow with a Cybears analyst",
        ],
      },
      {
        t: "Lab setup",
        items: [
          "Docker Compose: Wazuh, DFIR-IRIS, PostgreSQL",
          "Ollama running one small model locally",
          "Replay a few attacks, see alerts reach IRIS",
        ],
      },
      {
        t: "Dataset & labels",
        items: [
          "Choose source: Cybears, GUIDE, AIT, lab replay",
          "Define label schema and labelling guide",
          "Split dev / frozen test, tag it in git",
        ],
      },
      {
        t: "Baseline & spec",
        items: [
          "Non-LLM baseline: rules or simple classifier",
          "Implement metrics, set numeric targets",
          "Write architecture + interface specification",
        ],
      },
    ],
    deliver: ["SotA matrix, positioning page", "Lab repo, test set, baseline results", "Architecture and interface spec"],
    gate: "Test set frozen, baseline measured, targets agreed. If no real data: switch to GUIDE + AIT now.",
    milestone: "Specification and test set frozen",
    thesis: "Draft Ch.1 Introduction and Ch.2 State of the art. Skeleton of the whole thesis.",
  },
  {
    m: 2,
    name: "Core agent",
    tone: "blue",
    goal: "A thin vertical slice: one alert travels end-to-end and returns a validated structured suggestion.",
    weeks: [
      {
        t: "Platform adapter",
        items: [
          "Wazuh alerts into DFIR-IRIS alert API",
          "Internal alert schema (pydantic)",
          "Idempotent fetch, test with replayed alerts",
        ],
      },
      {
        t: "Context builder v1",
        items: [
          "Context-source interface (plug-in style)",
          "Asset context + ATT&CK technique mapping",
          "Unit tests, deterministic outputs",
        ],
      },
      {
        t: "Gateway & output",
        items: [
          "Model gateway over Ollama, config-driven",
          "Prompt v1, JSON schema output, retry on invalid",
          "Log every prompt and response",
        ],
      },
      {
        t: "First end-to-end",
        items: [
          "Triage one alert, show result in IRIS",
          "Harness skeleton: replay test set, compute metrics",
          "First metadata-only run (RQ1)",
        ],
      },
    ],
    deliver: ["Adapter + context v1 + gateway", "Schema-validated output", "Harness skeleton with first numbers"],
    gate: "One alert end-to-end and the harness runs on the full dev set. Otherwise cut scope of context v1.",
    thesis: "Draft Ch.3 Design: architecture, interfaces, output schema.",
  },
  {
    m: 3,
    name: "Memory & feedback",
    tone: "blue",
    goal: "Give the agent history and similar cases, close the loop with the analyst, run the first real evaluation.",
    weeks: [
      {
        t: "Entity history",
        items: [
          "PostgreSQL store of past alerts and decisions",
          "History per user, host, IP in the context",
          "Token budget: summarize, do not dump",
        ],
      },
      {
        t: "Similar alerts, TI",
        items: [
          "Embeddings + vector search of past alerts",
          "Threat-intel lookups, cached or local feeds",
          "Exclude test-set leaks from retrieval",
        ],
      },
      {
        t: "Write-back & feedback",
        items: [
          "Labelled AI note written to the IRIS case",
          "Capture analyst accept / correct",
          "Feedback stored as future memory",
        ],
      },
      {
        t: "Evaluation v1",
        items: [
          "Full test-set run with all sources",
          "Compare against the baseline",
          "Error analysis: top failure categories",
        ],
      },
    ],
    deliver: ["Memory + retrieval + TI", "Feedback loop in IRIS", "Evaluation v1 report"],
    gate: "Results vs. baseline known. If the agent is not better, fix context quality before adding features.",
    milestone: "Evaluation v1",
    thesis: "Draft Ch.4 Implementation. Start Ch.5 Evaluation protocol.",
  },
  {
    m: 4,
    name: "Correlation & benchmark",
    tone: "amber",
    goal: "Add the light correlation layer, then compare 3-4 open models on one frozen harness.",
    weeks: [
      {
        t: "Correlation layer",
        items: [
          "Group alerts by user, host, IP in a time window",
          "Incident candidate with timeline",
          "Timeline passed as extra context",
        ],
      },
      {
        t: "Correlation check",
        items: [
          "Test on AIT multi-step attack data",
          "Grouping quality: purity, fragmentation",
          "Keep it simple, rule-based",
        ],
      },
      {
        t: "Model benchmark",
        items: [
          "Pick 3-4 open models of different sizes",
          "Same prompts, schema, seeds, test set",
          "3 runs each, record variance",
        ],
      },
      {
        t: "Latency & hardware",
        items: [
          "p50 / p95 latency per alert",
          "GPU / RAM, quantization levels",
          "Quality vs. cost view (Pareto)",
        ],
      },
    ],
    deliver: ["Correlation layer (or documented cut)", "Model benchmark table", "Latency and hardware notes"],
    gate: "Benchmark table complete. If behind schedule: drop correlation, benchmark 2 models (4-month version).",
    thesis: "Write the benchmark and correlation sections of Ch.5.",
  },
  {
    m: 5,
    name: "Ablation & security",
    tone: "red",
    goal: "Quantify what each part adds, attack the agent, harden it, then freeze all results.",
    weeks: [
      {
        t: "Ablation runs",
        items: [
          "Remove or add each source one by one (C0-C5)",
          "Same model, same seeds, 3 runs",
          "Answer RQ2 with a table and plot",
        ],
      },
      {
        t: "Injection suite",
        items: [
          "Payloads in user-agent, username, URL, cmdline",
          "Goals: force close, leak data, change format",
          "Measure injection success rate (baseline)",
        ],
      },
      {
        t: "Mitigations",
        items: [
          "Field isolation and delimiting, sanitization",
          "Schema-constrained output, tool allow-list",
          "Re-run suite: before / after",
        ],
      },
      {
        t: "Calibration & freeze",
        items: [
          "Confidence calibration curves",
          "Confidence intervals, error taxonomy",
          "FREEZE: no new experiments after this week",
        ],
      },
    ],
    deliver: ["Ablation results (RQ2)", "Security test report (RQ4)", "Calibration analysis, frozen results"],
    gate: "All four RQs have evidence. Results frozen, no more experiments.",
    milestone: "Results frozen",
    thesis: "Write Ch.5 Results and Ch.6 Security evaluation.",
  },
  {
    m: 6,
    name: "Consolidation",
    tone: "green",
    goal: "Turn the work into something reusable: packaged code, honest write-up, demo, defense.",
    weeks: [
      {
        t: "Code freeze",
        items: [
          "Clean repo, containers, deployment guide",
          "One-command reproduction of all tables",
          "README, config examples, license check",
        ],
      },
      {
        t: "Thesis complete",
        items: [
          "Discussion, limits, threats to validity",
          "Conclusion answering each RQ",
          "Supervisor review of full draft",
        ],
      },
      {
        t: "Demo & reports",
        items: [
          "Scripted demo: alert to AI note to feedback",
          "Finalize benchmark and security reports",
          "Rehearse with the SOC team",
        ],
      },
      {
        t: "Defense & handover",
        items: [
          "Defense slides, rehearsal, corrections",
          "Backlog of follow-up work",
          "Handover session to Cybears / CyLabs",
        ],
      },
    ],
    deliver: ["Source, containers, deployment guide", "Frozen test set + evaluation harness", "Demo, thesis, handover backlog"],
    gate: "A colleague reproduces the results on a clean machine. Thesis submitted.",
    milestone: "Defense-ready",
    thesis: "Full thesis polished; figures, references, appendix with the frozen test-set description.",
  },
];

function ExtensionDiagram() {
  const left = [
    { y: 30, t: "Multi-source ingestion", s: "via adapter interface" },
    { y: 130, t: "Multi-tenancy", s: "per-client context scope" },
    { y: 230, t: "Client pilot", s: "containers + harness as CI gate" },
  ];
  const right = [
    { y: 30, t: "Fine-tuning", s: "on analyst feedback data" },
    { y: 130, t: "Guarded response", s: "validated schema + allow-list" },
    { y: 230, t: "New models / data", s: "via gateway + harness" },
  ];
  const node = (x: number, y: number, t: string, s: string, i: number, side: "l" | "r") => (
    <g key={t} className="pop" style={dly(i)}>
      <rect x={x} y={y} width="150" height="54" fill="#fff" stroke="#64748b" strokeDasharray="4 3" />
      <text x={x + 75} y={y + 22} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        {t}
      </text>
      <text x={x + 75} y={y + 40} textAnchor="middle" fontSize="8.8" fill="#64748b">
        {s}
      </text>
      <line
        x1={side === "l" ? x + 150 : x}
        y1={y + 27}
        x2={side === "l" ? 195 : 265}
        y2={150}
        stroke="#1d4ed8"
        className="flow"
      />
    </g>
  );
  return (
    <svg viewBox="0 0 460 310" className="w-full">
      {left.map((n, i) => node(0, n.y, n.t, n.s, i + 3, "l"))}
      {right.map((n, i) => node(310, n.y, n.t, n.s, i + 3, "r"))}
      <g className="pop" style={dly(0)}>
        <rect x="195" y="100" width="70" height="100" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2" />
        <text x="230" y="140" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">
          PFE
        </text>
        <text x="230" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">
          core
        </text>
        <text x="230" y="176" textAnchor="middle" fontSize="8.5" fill="#64748b">
          agent + harness
        </text>
      </g>
    </svg>
  );
}

export const part2: SlideDef[] = [

  {
    id: "pfe-frame",
    part: P2,
    section: "Framing the PFE",
    title: (
      <>
        <span className="text-emerald-700">II.1</span> A PFE: rigorous
        engineering, not a research programme
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-[1fr_1fr_1fr] gap-5">
        <div className="space-y-3">
          <Panel title="It is" tone="green" d={0}>
            <Bullets
              tone="green"
              d0={1}
              items={[
                "One scoped question with measurable answers",
                "A working, advisory system on a lab SOC",
                "Honest evaluation on a frozen test set",
                "Reproducible: code, containers, one command",
                "Modular, so others can extend it",
              ]}
              className="text-[12px]"
            />
          </Panel>
          <Panel title="It is not" tone="red" d={3}>
            <Bullets
              tone="red"
              d0={4}
              items={[
                "A search for a novel algorithm or model",
                "An exhaustive literature review",
                "A production deployment at a client",
                "A claim that the result generalizes everywhere",
              ]}
              className="text-[12px]"
            />
          </Panel>
        </div>

        <div>
          <R d={1}>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-blue-700">
              Six working rules
            </div>
          </R>
          <div className="space-y-2">
            {[
              ["Vertical slice first", "one alert end-to-end by end of month 2"],
              ["Freeze early", "test set frozen in month 1, never tuned on"],
              ["Measure before improving", "baseline first, every change measured"],
              ["Timebox", "each month ends with a go / no-go gate"],
              ["Write as you go", "thesis chapter every month"],
              ["Keep seams clean", "adapter, context, gateway, harness = extension points"],
            ].map(([t, d], i) => (
              <R key={t} d={i + 2}>
                <div className="flex gap-3 border border-slate-300 px-3 py-1.5">
                  <span className="text-[13px] font-bold text-blue-700">{i + 1}</span>
                  <div>
                    <div className="text-[12px] font-bold">{t}</div>
                    <div className="text-[11px] text-slate-600">{d}</div>
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Panel title="Enough rigor means" tone="blue" d={3}>
            <Bullets
              d0={4}
              items={[
                "Fixed test set and fixed metrics",
                "3 runs per configuration, report spread",
                "One variable changed at a time",
                "Limits stated openly",
              ]}
              className="text-[12px]"
            />
          </Panel>
          <Panel title="Why 6 months" tone="amber" d={6}>
            <div className="text-[12px] leading-snug">
              The base plan is 5 months plus thesis. The 6th month is a{" "}
              <b>consolidation buffer</b>: packaging, writing, demo, and a
              safety margin for data or hardware delays.
            </div>
          </Panel>
          <Panel title="Needs from Cybears" tone="slate" d={7}>
            <div className="text-[12px] leading-snug">
              Anonymized alerts + verdicts (if possible), an analyst for
              labelling review, one GPU machine.
            </div>
          </Panel>
        </div>
      </div>
    ),
  },

 
  {
    id: "gantt",
    part: P2,
    section: "Timeline",
    title: (
      <>
        <span className="text-emerald-700">II.2</span> 24 weeks at a glance
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <Gantt />
        <R d={16}>
          <div className="mt-auto text-[11px] text-slate-500">
            Dashed bar: cuttable (correlation). Dashed red lines: milestones.
          </div>
        </R>
      </div>
    ),
  },

  ...months.map((m, i) => monthSlide(m, i + 3)),

 
  {
    id: "scope",
    part: P2,
    section: "Scope control",
    title: (
      <>
        <span className="text-emerald-700">II.9</span> Scope control, risks and
        the 4-month fallback
      </>
    ),
    body: (
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              t: "Must",
              tone: "red" as Tone,
              items: [
                "Adapter + context builder + 1 model",
                "Frozen test set, baseline, harness",
                "Metadata-only vs. context ablation",
                "Injection suite + 1 mitigation",
              ],
            },
            {
              t: "Should",
              tone: "amber" as Tone,
              items: [
                "History, similar alerts, feedback loop",
                "Benchmark of 3-4 models",
                "Calibration analysis",
                "Full C0-C5 ablation",
              ],
            },
            {
              t: "Could",
              tone: "slate" as Tone,
              items: [
                "Correlation layer",
                "Several mitigation variants",
                "Fine-tuning (bonus)",
                "Extra datasets",
              ],
            },
          ].map((c, i) => (
            <div
              key={c.t}
              className={`reveal border bg-white ${toneBorder[c.tone]}`}
              style={dly(i)}
            >
              <div
                className={`border-b px-3 py-1.5 text-[12px] font-bold uppercase tracking-widest ${toneBorder[c.tone]} ${toneSoft[c.tone]} ${toneText[c.tone]}`}
              >
                {c.t}
              </div>
              <div className="px-3 py-2">
                <Bullets items={c.items} d0={i * 4 + 3} tone={c.tone} className="text-[11.5px]" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid flex-1 grid-cols-[1.4fr_1fr] gap-5">
          <div>
            <R d={4}>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-red-600">
                Main risks and mitigations
              </div>
            </R>
            <div className="border border-slate-300 text-[11.5px]">
              {[
                ["No Cybears data by month 1", "GUIDE + AIT + lab replay"],
                ["Noisy or biased labels", "audit a sample, report agreement"],
                ["Limited GPU", "smaller quantized models, benchmark 2"],
                ["Weak local model", "more deterministic context, report honestly"],
                ["Scope creep", "exit gates and the Could list"],
              ].map(([r, m], i) => (
                <div
                  key={r}
                  className="reveal grid grid-cols-2 gap-3 border-b border-slate-200 px-3 py-1.5 last:border-b-0"
                  style={dly(i + 5)}
                >
                  <span className="font-bold">{r}</span>
                  <span className="text-slate-600">→ {m}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <R d={5}>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-blue-700">
                Fallback: 4-month version
              </div>
            </R>
            <div className="border border-slate-300 p-3 text-[11px]">
              <div className="mb-1 text-slate-500">6 months (full)</div>
              <div className="mb-3 flex h-4">
                <div className="grow-x w-full bg-blue-700" style={dly(6)} />
              </div>
              <div className="mb-1 text-slate-500">4 months (reduced)</div>
              <div className="mb-3 flex h-4">
                <div className="grow-x w-2/3 bg-emerald-600" style={dly(8)} />
                <div className="grow-x w-1/3 border border-dashed border-slate-400" style={dly(9)} />
              </div>
              <Bullets
                items={["Drop the correlation layer", "Benchmark 2 models, not 3-4", "Keep ablation + injection tests"]}
                d0={9}
                className="text-[11px]"
              />
            </div>
          </div>
        </div>
      </div>
    ),
  },

  
  {
    id: "build-on",
    part: P2,
    section: "Beyond the PFE",
    title: (
      <>
        <span className="text-emerald-700">II.10</span> What can be built on
        top: deliverables, stack, profile
      </>
    ),
    body: (
      <div className="grid h-full grid-cols-[500px_1fr] gap-6">
        <div>
          <R d={0}>
            <div className="mb-1 text-[11px] font-bold uppercase tracking-widest text-blue-700">
              Extension points (out of scope now)
            </div>
          </R>
          <ExtensionDiagram />
          <R d={8}>
            <div className="border-l-4 border-blue-700 bg-blue-50 px-3 py-2 text-[11.5px] leading-snug">
              Each out-of-scope item plugs into a seam built during the PFE:
              no rewrite needed.
            </div>
          </R>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <Panel title="Deliverables" tone="green" d={2}>
              <Bullets
                tone="green"
                d0={3}
                items={[
                  "Architecture and interface specification",
                  "Source code, containers, deployment guide",
                  "Evaluation harness and frozen test set",
                  "Model benchmark report",
                  "Security test report",
                  "Demo and thesis",
                ]}
                className="text-[11.5px]"
              />
            </Panel>
          </div>
          <div className="space-y-3">
            <Panel title="Technologies" tone="blue" d={3}>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  "Python",
                  "FastAPI",
                  "PostgreSQL + vector search",
                  "Docker",
                  "Wazuh",
                  "DFIR-IRIS",
                  "Ollama / vLLM",
                  "MITRE ATT&CK",
                ].map((t, i) => (
                  <span
                    key={t}
                    className="reveal border border-slate-300 bg-slate-50 px-2 py-0.5"
                    style={dly(i + 4)}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Panel>
            <Panel title="Student profile" tone="amber" d={6}>
              <Bullets
                tone="amber"
                d0={7}
                items={[
                  "Master 2: cybersecurity, AI or software engineering",
                  "Good Python",
                  "Basics of SOC and SIEM",
                  "Interest in LLMs",
                ]}
                className="text-[11.5px]"
              />
            </Panel>
            <Panel title="Success looks like" tone="red" d={8}>
              <div className="text-[11.5px] leading-snug">
                A measured answer to the research question, a safe advisory
                agent that runs locally, and a base the team can extend.
              </div>
            </Panel>
          </div>
        </div>
      </div>
    ),
  },
];
