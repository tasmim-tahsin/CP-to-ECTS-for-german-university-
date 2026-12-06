import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import { CourseIcon, DegreeIcon } from "@/components/CalculatorIcons";

const points = ["Free to use", "No sign-up", "Works on your phone"];

const steps = [
  { title: "Find your numbers", text: "Look up your degree length and the total credits assigned by your university in your curriculum or transcript." },
  { title: "Enter them", text: "Type the numbers into the calculator. The result updates as you type." },
  { title: "Use the result", text: "Add the ECTS values to your application documents, and confirm them with the university you apply to." },
];

const faqs = [
  { q: "Which calculator should I use?", a: "Both give the same result when your number of semesters is twice your degree length in years. Pick the one that matches the numbers you have." },
  { q: "Where do I find my total credits?", a: "Check your university's curriculum, program handbook or grade sheet. Use the total credits assigned to the whole degree, not a single semester." },
  { q: "Is the result official?", a: "No. It is an estimate based on a standard conversion formula. German universities and uni-assist may apply their own rules, so confirm before you apply." },
];

const btnBase =
  "inline-flex items-center rounded-full px-[22px] py-3.5 font-bold transition focus-visible:outline-gold motion-reduce:transition-none";
const btnGold = `${btnBase} bg-gold text-[#241a00] hover:-translate-y-px motion-reduce:hover:translate-y-0`;
const btnGhost = `${btnBase} border border-white/40 text-white hover:bg-white/10`;

const sectionTitle = "heading mb-2.5 text-[clamp(1.6rem,3.6vw,2.3rem)] leading-[1.1]";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mt-4 grid grid-cols-1 items-center gap-2 overflow-hidden rounded-[28px] border border-white/10 bg-hero px-6 py-9 text-white md:grid-cols-[.9fr_1.1fr] md:py-12 md:pr-9 md:pl-11">
        <div>
          <h1 className="heading mb-[18px] text-[clamp(2.1rem,4.6vw,3.2rem)] leading-[1.04]">
            Turn your Bangladeshi credits into ECTS.
          </h1>
          <p className="max-w-[44ch] text-[1.08rem] text-white/80">
            Free calculators for Bachelor&apos;s and Master&apos;s applicants to German universities. Convert a full degree or a single course in seconds.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/degree" className={btnGold}>Convert a full degree</Link>
            <Link href="/course" className={btnGhost}>Convert one course</Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[.9rem] text-white/85">
            {points.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className="text-gold">
                  <path d="m4 10.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <HeroArt />
      </section>

      {/* Calculators */}
      <section className="mt-16 md:mt-[84px]" aria-labelledby="calc-h">
        <h2 id="calc-h" className={sectionTitle}>Choose your calculator</h2>
        <p className="mb-7 max-w-[58ch] text-muted">
          Use the full-degree calculator when you know your degree length in years. Use the single-course calculator when you work in semesters.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/degree" className="group flex flex-col gap-2.5 rounded-[22px] border border-line bg-surface p-7 transition hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <DegreeIcon />
            <h3 className="heading text-[1.4rem] tracking-[-0.02em]">Full degree to ECTS</h3>
            <p className="text-muted">Convert the credit points of a course using your degree length in years and the total credits of your degree.</p>
            <div className="mt-auto rounded-[10px] bg-tint px-3.5 py-3 text-[.92rem] font-semibold text-accent">CP × (60 × years) ÷ total credits</div>
            <span className="font-bold text-accent group-hover:underline">Open calculator</span>
          </Link>
          <Link href="/course" className="group flex flex-col gap-2.5 rounded-[22px] border border-line bg-surface p-7 transition hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <CourseIcon />
            <h3 className="heading text-[1.4rem] tracking-[-0.02em]">Single course to ECTS</h3>
            <p className="text-muted">Find what 1 credit point of your university is worth in ECTS, then convert any course.</p>
            <div className="mt-auto rounded-[10px] bg-tint px-3.5 py-3 text-[.92rem] font-semibold text-accent">Z = (30 × semesters) ÷ total credits</div>
            <span className="font-bold text-accent group-hover:underline">Open calculator</span>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="mt-16 md:mt-[84px]" aria-labelledby="how-h">
        <h2 id="how-h" className={sectionTitle}>How it works</h2>
        <p className="mb-7 text-muted">Three steps, no spreadsheet needed.</p>
        <ol className="grid list-none gap-9 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-line pt-7">
              <span className="absolute -top-[19px] left-0 grid size-9 place-items-center rounded-full bg-accent font-extrabold text-accent-ink">
                {i + 1}
              </span>
              <h3 className="mb-1.5 text-[1.1rem] font-bold">{s.title}</h3>
              <p className="text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* What is ECTS */}
      <section className="mt-16 md:mt-[84px]">
        <div className="grid items-center gap-7 rounded-[26px] border border-line bg-surface p-[22px] md:grid-cols-2 md:gap-10 md:p-10">
          <div>
            <h2 className={sectionTitle}>What is ECTS?</h2>
            <p className="mb-3 max-w-[46ch] text-muted">
              ECTS is the credit system used by German universities. It measures student workload, so courses from different countries can be compared.
            </p>
            <p className="max-w-[46ch] text-muted">
              Bachelor&apos;s programs typically carry 180 to 240 ECTS, and Master&apos;s programs 60 to 120.
            </p>
          </div>
          <div role="img" aria-label="One academic year is 60 ECTS, made of two semesters of 30 ECTS each" className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between rounded-t-[14px] rounded-b-md bg-accent px-[18px] py-4 font-semibold text-accent-ink">
              <span>1 academic year</span>
              <b className="font-display text-[1.4rem]">60 ECTS</b>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {["Semester 1", "Semester 2"].map((s, i) => (
                <div key={s} className={"flex items-center justify-between rounded-t-md bg-tint px-4 py-3.5 text-[.95rem] font-semibold " + (i === 0 ? "rounded-bl-[14px] rounded-br-md" : "rounded-b-[14px]")}>
                  {s}
                  <b className="text-[1.2rem] text-accent">30</b>
                </div>
              ))}
            </div>
            <p className="mx-0.5 mt-2.5 text-[.88rem] text-muted">1 ECTS equals about 25 to 30 hours of study.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-16 md:mt-[84px]" aria-labelledby="faq-h">
        <h2 id="faq-h" className={sectionTitle}>Common questions</h2>
        <div className="mt-7 border-t border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl leading-none font-normal text-accent transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              <p className="mb-[18px] max-w-[62ch] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="my-16 rounded-[28px] border border-white/10 bg-hero px-6 py-14 text-center text-white md:my-[84px]">
        <h2 className="heading mb-2.5 text-[clamp(1.7rem,4vw,2.5rem)] leading-[1.1]">Ready to convert your credits?</h2>
        <p className="text-white/80">Pick a calculator and get your ECTS value in seconds.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/degree" className={btnGold}>Convert a full degree</Link>
          <Link href="/course" className={btnGhost}>Convert one course</Link>
        </div>
      </section>
    </>
  );
}
