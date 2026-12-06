import type { Metadata } from "next";
import DegreeCalculator from "@/components/DegreeCalculator";

export const metadata: Metadata = { title: "Full Degree to ECTS Calculator" };

export default function DegreePage() {
  return <DegreeCalculator />;
}
