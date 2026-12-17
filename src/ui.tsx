import type { CSSProperties, ReactNode } from "react";

export type Tone = "blue" | "red" | "green" | "amber" | "slate";

export const toneText: Record<Tone, string> = {
  blue: "text-blue-700",
  red: "text-red-600",
  green: "text-emerald-700",
  amber: "text-amber-600",
  slate: "text-slate-600",
};
export const toneBorder: Record<Tone, string> = {
  blue: "border-blue-700",
  red: "border-red-600",
  green: "border-emerald-600",
  amber: "border-amber-500",
  slate: "border-slate-400",
};
export const toneSoft: Record<Tone, string> = {
  blue: "bg-blue-50",
  red: "bg-red-50",
  green: "bg-emerald-50",
  amber: "bg-amber-50",
  slate: "bg-slate-50",
};
export const toneSolid: Record<Tone, string> = {
  blue: "bg-blue-700",
  red: "bg-red-600",
  green: "bg-emerald-600",
  amber: "bg-amber-500",
  slate: "bg-slate-500",
};

export const dly = (n: number) => ({ "--d": n }) as CSSProperties;

export function R({
  d = 0,
  className = "",
  children,
}: {
  d?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`reveal ${className}`} style={dly(d)}>
      {children}
    </div>
  );
}

export function Tag({
  tone = "blue",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block border px-1.5 py-[1px] text-[10px] font-bold uppercase tracking-wider ${toneText[tone]} ${toneBorder[tone]} ${toneSoft[tone]}`}
    >
      {children}
    </span>
  );
}

export function Panel({
  title,
  tone = "blue",
  d = 0,
  className = "",
  children,
}: {
  title?: ReactNode;
  tone?: Tone;
  d?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`reveal border border-slate-300 bg-white ${className}`}
      style={dly(d)}
    >
      {title && (
        <div
          className={`flex items-center gap-2 border-b border-slate-200 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest ${toneText[tone]}`}
        >
          <span className={`inline-block h-2 w-2 ${toneSolid[tone]}`} />
          {title}
        </div>
      )}
      <div className="px-3 py-2.5">{children}</div>
    </div>
  );
}

export function Bullets({
  items,
  d0 = 0,
  tone = "blue",
  className = "text-[13px]",
}: {
  items: ReactNode[];
  d0?: number;
  tone?: Tone;
  className?: string;
}) {
  return (
    <ul className={`space-y-1.5 ${className}`}>
      {items.map((it, i) => (
        <li
          key={i}
          className="reveal flex gap-2 leading-snug"
          style={dly(d0 + i)}
        >
          <span
            className={`mt-[6px] h-1.5 w-1.5 shrink-0 ${toneSolid[tone]}`}
          />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Fig({
  n,
  caption,
  children,
  className = "",
}: {
  n: number;
  caption: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      {children}
      <figcaption className="mt-1.5 text-[11px] leading-snug text-slate-500">
        <b className="text-slate-800">Fig. {n}.</b> {caption}
      </figcaption>
    </figure>
  );
}

export type SlideDef = {
  id: string;
  part: string;
  section: string;
  title?: ReactNode;
  bare?: boolean;
  body: ReactNode;
};
