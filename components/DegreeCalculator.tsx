"use client";

import { useRef, useState } from "react";
import CalcShell, { BigNumber, ErrorMessage, ResultBox } from "./CalcShell";
import Field from "./Field";
import { degreeToEcts, fmt } from "@/lib/ects";

const DEFAULT_FORMULA = "CP × (60 × years) ÷ total credits";

export default function DegreeCalculator() {
  const [cp, setCp] = useState("");
  const [years, setYears] = useState("");
  const [total, setTotal] = useState("");
  const firstInput = useRef<HTMLInputElement>(null);

  const empty = cp === "" || years === "" || total === "";
  const x = parseFloat(cp);
  const y = parseFloat(years);
  const z = parseFloat(total);
  const bad = {
    cp: !empty && (isNaN(x) || x < 0),
    years: !empty && (isNaN(y) || y <= 0),
    total: !empty && (isNaN(z) || z <= 0),
  };
  const hasError = bad.cp || bad.years || bad.total;
  const result = !empty && !hasError ? degreeToEcts(x, y, z) : null;

  return (
    <CalcShell
      title="CP to ECTS calculator"
      subtitle="Convert your course credit points into ECTS."
      hasInput={cp !== "" || years !== "" || total !== ""}
      // note="Based on the FU Berlin formula: ECTS = CP × (60 × years) ÷ total credits of the degree."
      onClear={() => {
        setCp("");
        setYears("");
        setTotal("");
        firstInput.current?.focus();
      }}
      onExample={() => {
        setCp("136");
        setYears("4");
        setTotal("136");
      }}
    >
      <Field id="cp" label="Credits completed" placeholder="e.g. 136" value={cp} onChange={setCp} invalid={bad.cp} inputRef={firstInput} />
      <div className="grid grid-cols-1 gap-x-3 min-[381px]:grid-cols-2">
        <Field id="years" label="Degree length" hint="(years)" placeholder="e.g. 4" value={years} onChange={setYears} invalid={bad.years} />
        <Field id="total" label="Total credits" hint="(CP)" placeholder="e.g. 136" value={total} onChange={setTotal} invalid={bad.total} />
      </div>
      <ErrorMessage>{hasError ? "Enter positive numbers. Years and total credits must be above 0." : ""}</ErrorMessage>

      <ResultBox>
        <BigNumber value={result === null ? "–" : fmt(result)} label="ECTS" />
        <div className="mt-2.5 text-[.82rem] break-words text-muted">
          {result === null ? DEFAULT_FORMULA : `${fmt(x)} × (60 × ${fmt(y)}) ÷ ${fmt(z)} = ${fmt(result)}`}
        </div>
        <div className="mt-2 text-[.82rem] break-words text-muted underline decoration-dashed decoration-1 underline-offset-2">
          Remember a 4 years Bachelor's degree from Bangladesh will count as <span className=" text-[1rem] text-amber-300">180</span> ECTS !
        </div>
      </ResultBox>
    </CalcShell>
  );
}