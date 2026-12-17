import { useCallback, useEffect, useMemo, useState } from "react";
import { part1 } from "./slides/part1";
import { part2 } from "./slides/part2";

const W = 1280;
const H = 720;

export default function App() {
  const slides = useMemo(() => [...part1, ...part2], []);
  const total = slides.length;

  const fromHash = () => {
    const n = parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0;
  };

  const [index, setIndex] = useState(fromHash);
  const [scale, setScale] = useState(1);

  const go = useCallback(
    (f: (i: number) => number) =>
      setIndex((i) => Math.min(Math.max(f(i), 0), total - 1)),
    [total],
  );

  useEffect(() => {
    const fit = () =>
      setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, "", `#${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        go((i) => i + 1);
      } else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        go((i) => i - 1);
      } else if (e.key === "Home") go(() => 0);
      else if (e.key === "End") go(() => total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total]);

  const s = slides[index];

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-white">
      <div
        className="relative shrink-0 overflow-hidden bg-white"
        style={{
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <div className="absolute left-0 top-0 z-20 h-[3px] w-full bg-slate-100">
          <div
            className="h-full bg-blue-700 transition-all duration-500"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>

        <div key={s.id} className="absolute inset-0">
          {s.bare ? (
            s.body
          ) : (
            <div className="absolute inset-0 flex flex-col px-14 pb-12 pt-8">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                <span className="text-blue-700">{s.part}</span>
                <span className="text-slate-300">/</span>
                <span>{s.section}</span>
              </div>
              <h2 className="reveal mt-2 text-[29px] font-bold leading-tight tracking-tight">
                {s.title}
              </h2>
              <div className="mt-3 h-px w-full bg-slate-300" />
              <div className="mt-5 min-h-0 flex-1">{s.body}</div>
            </div>
          )}
        </div>

        <div className="absolute bottom-3 left-14 right-14 z-20 flex items-center justify-between text-[10px] text-slate-400">
          <span>
            PFE Proposal · AI Agent for SOC Alert Triage · Cybears / CyLabs R&amp;D
          </span>
          <span className="flex items-center gap-3">
            <button
              aria-label="Previous slide"
              onClick={() => go((i) => i - 1)}
              className="px-1.5 text-sm text-slate-500 hover:text-blue-700"
            >
              &lt;
            </button>
            <span className="tabular-nums">
              {String(index + 1).padStart(2, "0")} / {total}
            </span>
            <button
              aria-label="Next slide"
              onClick={() => go((i) => i + 1)}
              className="px-1.5 text-sm text-slate-500 hover:text-blue-700"
            >
              &gt;
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
