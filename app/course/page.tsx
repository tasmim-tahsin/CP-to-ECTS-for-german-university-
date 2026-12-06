import type { Metadata } from "next";
import CourseCalculator from "@/components/CourseCalculator";

export const metadata: Metadata = { title: "Single Course to ECTS Calculator" };

export default function CoursePage() {
  return <CourseCalculator />;
}
