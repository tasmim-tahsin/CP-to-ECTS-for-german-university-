import type { Metadata } from "next";
import Article from "@/components/Article";
import JsonLd from "@/components/JsonLd";
import VpdCalculator from "@/components/VpdCalculator";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "VPD German Grade Calculator (Modified Bavarian Formula)",
  description:
    "Estimate your German grade for a VPD using the Modified Bavarian Formula. Enter your maximum grade, minimum passing grade and your grade. Free calculator with the KMK truncation rule.",
  alternates: { canonical: "/vpd" },
};

export default function VpdPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "VPD German Grade Calculator",
          url: `${SITE_URL}/vpd`,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          inLanguage: "en",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />

      <div className="mx-auto mt-2 w-full max-w-160">
        <h1 className="mt-2 mb-1 text-[1.4rem] font-bold tracking-tight">VPD German grade calculator</h1>
        <p className="mb-5 text-[.95rem] text-muted">
          Convert your grade to the German 1.0 to 5.0 scale with the Modified Bavarian Formula.
        </p>
      </div>

      <VpdCalculator />

      <div className="mt-10">
        <Article>
          <h2>The Modified Bavarian Formula</h2>
          <p>
            A VPD (preliminary review documentation) shows your degree and your grade converted to the German system.
            The conversion uses the Modified Bavarian Formula. In Germany, 1.0 is the best grade and 4.0 is the lowest
            passing grade.
          </p>
          <div className="formula">German grade = 1 + 3 × (Max − Yours) ÷ (Max − Min passing)</div>
          <p>
            <b>Max</b> is the best grade on your university&apos;s scale, <b>Min passing</b> is the lowest grade that
            still counts as a pass, and <b>Yours</b> is your own final grade.
          </p>

          <h2>Truncate, don&apos;t round</h2>
          <p>
            Under the KMK rule, the result is cut off after one decimal place. It is not rounded. For example, 2.875
            becomes 2.8, not 2.9. The calculator shows both the exact value and the truncated grade.
          </p>

          <h2>Worked example</h2>
          <p>A 4.00 scale where 2.00 is the lowest pass, and your CGPA is 2.75:</p>
          <div className="formula">1 + 3 × (4 − 2.75) ÷ (4 − 2) = 2.875, which becomes 2.8 (Befriedigend)</div>

          <h2>Good to know</h2>
          <p>
            This is an estimate. The official grade on a VPD is decided by uni-assist or the university, and they can
            use their own conversion rules, so treat this as a guide. Use the maximum and minimum passing grades from
            your own transcript or grading scale. This calculator is for scales where a higher number is a better
            grade.
          </p>
        </Article>
      </div>
    </>
  );
}
