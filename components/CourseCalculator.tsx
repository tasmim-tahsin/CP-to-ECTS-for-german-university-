"use client";

import { useRef, useState } from "react";
import CalcShell, { BigNumber, ErrorMessage, ResultBox } from "./CalcShell";
import Field from "./Field";
import MyCourses from "./MyCourses";
import { ectsPerCredit, fmt } from "@/lib/ects";

const DEFAULT_FORMULA = "Z = (30 × X) ÷ Y";

export default function CourseCalculator() {
  const [sem, setSem] = useState("");
  const [total, setTotal] = useState("");
  const [cp, setCp] = useState("");
  const firstInput = useRef<HTMLInputElement>(null);

  const ready = sem !== "" && total !== "";
  const x = parseFloat(sem);
  const y = parseFloat(total);
  const c = cp === "" ? null : parseFloat(cp);
  const bad = {
    sem: ready && (isNaN(x) || x <= 0),
    total: ready && (isNaN(y) || y <= 0),
    cp: ready && c !== null && (isNaN(c) || c < 0),
  };
  const hasError = bad.sem || bad.total || bad.cp;
  const z = ready && !hasError ? ectsPerCredit(x, y) : null;

  return (
    <>
    <CalcShell
      title="Single course to ECTS"
      subtitle="Find the ECTS value of 1 credit point at your university, then convert any course."
      hasInput={sem !== "" || total !== "" || cp !== ""}
      // note="1 credit point of your university = (30 × X) ÷ Y ECTS, where X is the standard period of study in semesters and Y is the total credits assigned by your university."
      onClear={() => {
        setSem("");
        setTotal("");
        setCp("");
        firstInput.current?.focus();
      }}
      onExample={() => {
        setSem("8");
        setTotal("148");
        setCp("3");
      }}
    >
      <div className="grid grid-cols-1 gap-x-3 min-[381px]:grid-cols-2">
        <Field id="sem" label="Standard period of study" hint="(semesters, X)" placeholder="e.g. 8" value={sem} onChange={setSem} invalid={bad.sem} inputRef={firstInput} />
        <Field id="total" label="Total credits of your degree" hint="(Y)" placeholder="e.g. 148" value={total} onChange={setTotal} invalid={bad.total} />
      </div>
      <Field id="cp" label="Credits of one course" hint="(optional)" placeholder="e.g. 3" value={cp} onChange={setCp} invalid={bad.cp} />
      <ErrorMessage>{hasError ? "Enter positive numbers. Semesters and total credits must be above 0." : ""}</ErrorMessage>

      <ResultBox>
        <BigNumber value={z === null ? "–" : fmt(z, 4)} label="ECTS per 1 credit point (Z)" />
        <div className="mt-2.5 text-[.82rem] break-words text-muted">
          {z === null ? DEFAULT_FORMULA : `(30 × ${fmt(x)}) ÷ ${fmt(y)} = ${fmt(z, 4)}`}
        </div>
        {z !== null && c !== null && (
          <div className="mt-3 border-t border-line pt-3 text-[.95rem]">
            {fmt(c)} credits × {fmt(z, 4)} = <b className="text-accent tabular-nums">{fmt(c * z)} ECTS</b>
          </div>
        )}
      </ResultBox>
    </CalcShell>
    <MyCourses z={z} />
    </>
  );
}