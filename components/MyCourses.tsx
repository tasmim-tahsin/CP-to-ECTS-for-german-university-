"use client";

import { useRef, useState } from "react";
import { fmt } from "@/lib/ects";

type Course = { id: number; name: string; credits: number };
type FormError = { field: "name" | "credits"; message: string } | null;

const inputClass =
  "w-full rounded-[10px] border border-line bg-page px-3.5 py-3 text-[1.05rem] aria-[invalid=true]:border-danger";

/**
 * Lets a student list their courses and see the ECTS of each one.
 * `z` is the ECTS value of 1 credit point from the calculator above (null until it can be calculated).
 * Only name and credits are stored, so every ECTS value follows the calculator if its numbers change.
 */
export default function MyCourses({ z }: { z: number | null }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [name, setName] = useState("");
  const [credits, setCredits] = useState("");
  const [error, setError] = useState<FormError>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const creditsInput = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  function addCourse(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    const c = parseFloat(credits);

    if (trimmed === "") {
      setError({ field: "name", message: "Enter a course name." });
      nameInput.current?.focus();
      return;
    }
    if (credits === "" || isNaN(c) || c <= 0) {
      setError({ field: "credits", message: "Enter credits above 0." });
      creditsInput.current?.focus();
      return;
    }

    setCourses((prev) => [...prev, { id: nextId.current++, name: trimmed, credits: c }]);
    setName("");
    setCredits("");
    setError(null);
    nameInput.current?.focus();
  }

  function removeCourse(id: number) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);

  return (
    <section aria-labelledby="my-courses-h" className="mx-auto mb-10 w-full max-w-[440px]">
      <h2 id="my-courses-h" className="heading mb-1 text-[1.3rem] tracking-[-0.02em]">
        My courses
      </h2>
      <p className="mb-4 text-[.95rem] text-muted">
        Add a course and its credits to see its ECTS, so you can compare it with a program&apos;s requirements.
      </p>

      <div className="rounded-[14px] border border-line bg-surface p-5">
        <p className="mb-4 rounded-[10px] bg-tint px-3.5 py-2.5 text-[.88rem] text-muted">
          {z === null ? (
            "Enter the semesters and total credits in the calculator above to calculate ECTS."
          ) : (
            <>
              Using <b className="text-accent tabular-nums">{fmt(z, 4)}</b> ECTS per 1 credit point (Z)
            </>
          )}
        </p>

        <form onSubmit={addCourse} noValidate>
          <div className="grid grid-cols-[1fr_7rem] gap-x-3 gap-y-3">
            <div>
              <label htmlFor="course-name" className="mb-1.5 block text-[.92rem] font-semibold">
                Course name
              </label>
              <input
                id="course-name"
                ref={nameInput}
                type="text"
                maxLength={80}
                placeholder="e.g. Statistics"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={error?.field === "name" || undefined}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="course-credits" className="mb-1.5 block text-[.92rem] font-semibold">
                Credits
              </label>
              <input
                id="course-credits"
                ref={creditsInput}
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="e.g. 3"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
                aria-invalid={error?.field === "credits" || undefined}
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              className="col-span-2 cursor-pointer rounded-[10px] border border-accent bg-accent p-3 font-semibold text-accent-ink"
            >
              Add course
            </button>
          </div>
          <p role="alert" className="mt-2 min-h-[1.2em] text-[.85rem] text-danger">
            {error?.message}
          </p>
        </form>

        {courses.length === 0 ? (
          <p className="mt-2 rounded-[10px] border border-dashed border-line px-4 py-6 text-center text-[.92rem] text-muted">
            No courses yet. Add your first course above.
          </p>
        ) : (
          <>
            <ul className="mt-2 divide-y divide-line border-t border-line">
              {courses.map((c) => (
                <li key={c.id} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold break-words">{c.name}</p>
                    <p className="text-[.82rem] text-muted tabular-nums">
                      {fmt(c.credits)} {c.credits === 1 ? "credit" : "credits"}
                      {z !== null && ` × ${fmt(z, 4)}`}
                    </p>
                  </div>
                  <p className="text-right whitespace-nowrap">
                    <b className="text-[1.15rem] text-accent tabular-nums">{z === null ? "–" : fmt(c.credits * z)}</b>{" "}
                    <span className="text-[.8rem] text-muted">ECTS</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => removeCourse(c.id)}
                    aria-label={`Delete ${c.name}`}
                    title="Delete course"
                    className="grid size-9 flex-none cursor-pointer place-items-center rounded-lg border border-line text-muted transition-colors hover:border-danger hover:text-danger motion-reduce:transition-none"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <div
              aria-live="polite"
              className="flex items-center justify-between gap-3 rounded-xl bg-tint px-4 py-3 text-[.95rem]"
            >
              <span>
                <b>Total</b>
                <span className="text-muted">
                  {" "}
                  · {courses.length} {courses.length === 1 ? "course" : "courses"}, {fmt(totalCredits)} credits
                </span>
              </span>
              <span className="whitespace-nowrap">
                <b className="text-[1.15rem] text-accent tabular-nums">{z === null ? "–" : fmt(totalCredits * z)}</b>{" "}
                <span className="text-[.8rem] text-muted">ECTS</span>
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}