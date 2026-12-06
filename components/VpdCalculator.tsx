"use client";

import { useRef, useState } from "react";
import Field from "./Field";
import { ErrorMessage } from "./CalcShell";

/* ---------- German grade scale ---------- */

type Band = {
  name: string;
  english: string;
  range: string;
  percent: string;
  color: string;
  note: string;
};

const BANDS: Band[] = [
  {
    name: "Sehr Gut",
    english: "Very Good",
    range: "1.0 – 1.5",
    percent: "90–100%",
    color: "#16a34a",
    note: "Excellent performance. A strong grade, even for competitive and restricted programs.",
  },
  {
    name: "Gut",
    english: "Good",
    range: "1.6 – 2.5",
    percent: "80–89%",
    color: "#0ea5e9",
    note: "Good performance, well above average. Competitive for most programs across Germany.",
  },
  {
    name: "Befriedigend",
    english: "Satisfactory",
    range: "2.6 – 3.5",
    percent: "65–79%",
    color: "#d97706",
    note: "Satisfactory, around average. Fine for many programs, but very competitive ones may ask for a stronger grade.",
  },
  {
    name: "Ausreichend",
    english: "Sufficient",
    range: "3.6 – 4.0",
    percent: "50–64%",
    color: "#ea580c",
    note: "Sufficient, the lowest passing level. Open-admission programs may accept it, selective programs usually will not.",
  },
  {
    name: "Mangelhaft",
    english: "Deficient",
    range: "4.1 – 5.0",
    percent: "0–49%",
    color: "#ef4444",
    note: "Deficient, which is below a pass in the German system.",
  },
];

function bandIndex(grade: number): number {
  if (grade <= 1.5) return 0;
  if (grade <= 2.5) return 1;
  if (grade <= 3.5) return 2;
  if (grade <= 4.0) return 3;
  return 4;
}

/* ---------- math ---------- */

/** Modified Bavarian formula: 1 + 3 × (max − yours) ÷ (max − minimum passing) */
function bavarian(max: number, min: number, yours: number): number {
  return 1 + (3 * (max - yours)) / (max - min);
}

/** KMK rule: cut off after one decimal place, never round (2.875 becomes 2.8). */
function truncate1(n: number): number {
  return Math.floor(n * 10 + 1e-9) / 10;
}

function show(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

/* ---------- component ---------- */

export default function VpdCalculator() {
  const [max, setMax] = useState("");
  const [min, setMin] = useState("");
  const [grade, setGrade] = useState("");
  const firstInput = useRef<HTMLInputElement>(null);

  const touched = max !== "" && min !== "" && grade !== "";
  const mx = parseFloat(max);
  const mn = parseFloat(min);
  const yg = parseFloat(grade);

  let error = "";
  const bad = { max: false, min: false, grade: false };
  if (touched) {
    if (isNaN(mx) || isNaN(mn) || isNaN(yg) || mx <= 0 || mn < 0 || yg < 0) {
      error = "Enter valid positive numbers.";
      bad.max = isNaN(mx) || mx <= 0;
      bad.min = isNaN(mn) || mn < 0;
      bad.grade = isNaN(yg) || yg < 0;
    } else if (mx <= mn) {
      error = "The maximum grade must be higher than the minimum passing grade.";
      bad.max = bad.min = true;
    } else if (yg > mx) {
      error = "Your grade cannot be higher than the maximum grade.";
      bad.grade = true;
    } else if (yg < mn) {
      error = "Your grade is below the minimum passing grade, so it cannot be converted.";
      bad.grade = true;
    }
  }

  const ready = touched && error === "";
  const exact = ready ? bavarian(mx, mn, yg) : null;
  const final = exact === null ? null : truncate1(exact);
  const idx = final === null ? null : bandIndex(final);
  const band = idx === null ? null : BANDS[idx];
  const accent = band?.color ?? "var(--muted)";
  const position = final === null ? 0 : ((Math.min(Math.max(final, 1), 5) - 1) / 4) * 100;

  return (
    <div className="mx-auto w-full max-w-160">
      {/* Inputs */}
      <div className="rounded-[14px] border border-line bg-surface p-5">
        <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
          <Field id="max" label="Maximum grade" hint="(best on your scale)" placeholder="e.g. 4.00" value={max} onChange={setMax} invalid={bad.max} inputRef={firstInput} />
          <Field id="min" label="Minimum passing grade" hint="(lowest pass)" placeholder="e.g. 2.50" value={min} onChange={setMin} invalid={bad.min} />
        </div>
        <Field id="grade" label="Your grade" hint="(final CGPA or grade)" placeholder="e.g. 3.50" value={grade} onChange={setGrade} invalid={bad.grade} />
        <ErrorMessage>{error}</ErrorMessage>
        <div className="mt-2 flex gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMax("");
              setMin("");
              setGrade("");
              firstInput.current?.focus();
            }}
            className="flex-1 cursor-pointer rounded-[10px] border border-line bg-surface p-3 font-semibold"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => {
              setMax("4");
              setMin("2.5");
              setGrade("3.50");
            }}
            className="flex-1 cursor-pointer rounded-[10px] border border-accent bg-accent p-3 font-semibold text-accent-ink"
          >
            Use example
          </button>
        </div>
      </div>

      {/* Result */}
      <div aria-live="polite" className="mt-5 rounded-[20px] border border-line bg-surface p-6 md:p-7">
        <p className="text-[.75rem] font-semibold tracking-[0.12em] text-muted">RESULT</p>

        <div className="mt-3 flex items-end gap-3">
          <span
            className="heading text-[4.2rem] leading-none tabular-nums md:text-[5rem]"
            style={{ color: accent }}
          >
            {final === null ? "–" : final.toFixed(1)}
          </span>
          {band && (
            <span
              className="mb-2 rounded-full px-3 py-1 text-[.85rem] font-bold"
              style={{ color: band.color, background: `color-mix(in srgb, ${band.color} 16%, transparent)` }}
            >
              {band.name}
            </span>
          )}
        </div>

        {/* scale */}
        <div className="mt-7 px-2.75">
          <div
            role="img"
            aria-label={
              final === null
                ? "German grade scale from 1.0 to 5.0"
                : `German grade ${final.toFixed(1)} on a scale from 1.0 (best) to 5.0`
            }
            className="relative h-2 rounded-full"
            style={{
              background:
                "linear-gradient(90deg,#16a34a 0%,#0ea5e9 35%,#f59e0b 62%,#ea580c 80%,#ef4444 100%)",
            }}
          >
            {final !== null && (
              <span
                className="absolute top-1/2 size-5.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#14201c] shadow-md ring-[3px] ring-white transition-[left] duration-500 motion-reduce:transition-none"
                style={{ left: `${position}%` }}
              />
            )}
          </div>
          <div className="mt-3.5 flex justify-between font-mono text-[.78rem] text-muted" aria-hidden="true">
            {["1.0", "2.0", "3.0", "4.0", "5.0"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        {/* note */}
        <div
          className="mt-6 rounded-[10px] bg-page px-4 py-3.5 text-[.95rem] text-muted"
          style={{ borderLeft: `3px solid ${accent}` }}
        >
          {band
            ? band.note
            : "Enter your maximum grade, minimum passing grade and your grade to see your German grade estimate."}
        </div>

        {/* working */}
        {exact !== null && final !== null && (
          <div className="mt-4 space-y-1 text-[.85rem] text-muted">
            <p className="wrap-break-word">
              1 + 3 × ({show(mx)} − {show(yg)}) ÷ ({show(mx)} − {show(mn)}) = <b className="text-ink">{show(exact)}</b>
            </p>
            <p>
              Truncated to one decimal (not rounded): <b className="text-ink">{final.toFixed(1)}</b>
            </p>
          </div>
        )}
      </div>

      {/* Scale table */}
      <div className="mt-5 overflow-x-auto rounded-[20px] border border-line bg-surface">
        <table className="w-full min-w-115 text-left text-[.9rem]">
          <caption className="px-5 pt-4 pb-2 text-left text-[.75rem] font-semibold tracking-[0.12em] text-muted">
            GERMAN GRADE SCALE
          </caption>
          <thead>
            <tr className="text-[.78rem] text-muted">
              <th scope="col" className="px-5 py-2 font-semibold">Grade</th>
              <th scope="col" className="px-2 py-2 font-semibold">German</th>
              <th scope="col" className="px-2 py-2 font-semibold">English</th>
              <th scope="col" className="px-5 py-2 font-semibold">Percent</th>
            </tr>
          </thead>
          <tbody>
            {BANDS.map((b, i) => (
              <tr key={b.name} className={i === idx ? "bg-tint" : ""} aria-current={i === idx ? "true" : undefined}>
                <td className="px-5 py-2.5 font-mono">
                  <span className="mr-2 inline-block size-2.5 rounded-full align-middle" style={{ background: b.color }} aria-hidden="true" />
                  {b.range}
                </td>
                <td className="px-2 py-2.5 font-semibold">{b.name}</td>
                <td className="px-2 py-2.5 text-muted">{b.english}</td>
                <td className="px-5 py-2.5 text-muted">{b.percent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
