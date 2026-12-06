/** Round to `digits` decimals and format for display. */
export function fmt(n: number, digits = 2): string {
  const f = 10 ** digits;
  return (Math.round(n * f) / f).toLocaleString("en-US", { maximumFractionDigits: digits });
}

/** Full degree: ECTS = CP × (60 × years) ÷ total credits */
export function degreeToEcts(cp: number, years: number, total: number): number {
  return (cp * (60 * years)) / total;
}

/** Single course: Z = (30 × semesters) ÷ total credits (ECTS per 1 credit point) */
export function ectsPerCredit(semesters: number, total: number): number {
  return (30 * semesters) / total;
}
