import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Requirements Matching (Coming Soon)",
  description:
    "Soon: upload your Bachelor's course descriptions, paste a German university's requirements, and see how well you fit the program.",
};

const FACEBOOK_URL = "https://www.facebook.com/share/1BKjYEU5Ab/";
const EMAIL = "tahsinniyan@gmail.com";

/* ---------- small icons ---------- */

const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "size-12 text-accent",
};

function UploadIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 6h16l8 8v28H12z" />
      <path d="M28 6v8h8" />
      <path d="M24 35V22m0 0-5 5m5-5 5 5" stroke="#f4b942" />
    </svg>
  );
}
function PasteIcon() {
  return (
    <svg {...iconProps}>
      <rect x="9" y="9" width="30" height="33" rx="4" />
      <path d="M18 9V6h12v3" />
      <path d="M16 20h16M16 27h16M16 34h9" />
    </svg>
  );
}
function ResultIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 34a16 16 0 1 1 32 0" />
      <path d="M24 34l7-10" stroke="#f4b942" />
      <circle cx="24" cy="34" r="2.6" fill="currentColor" />
    </svg>
  );
}
function MapIcon() {
  return (
    <svg {...iconProps}>
      <rect x="6" y="8" width="14" height="10" rx="3" />
      <rect x="6" y="30" width="14" height="10" rx="3" />
      <rect x="28" y="19" width="14" height="10" rx="3" />
      <path d="M20 13h4a4 4 0 0 1 4 4v2M20 35h4a4 4 0 0 0 4-4v-2" stroke="#f4b942" />
    </svg>
  );
}
function GapIcon() {
  return (
    <svg {...iconProps}>
      <path d="M24 7 5 40h38z" />
      <path d="M24 20v9" stroke="#f4b942" />
      <circle cx="24" cy="34" r="1.2" fill="currentColor" />
    </svg>
  );
}
function BookIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 10c6-2 13-2 18 2v28c-5-4-12-4-18-2z" />
      <path d="M42 10c-6-2-13-2-18 2v28c5-4 12-4 18-2z" />
      <path d="M33 4h6v13l-3-3-3 3z" fill="#f4b942" stroke="none" />
    </svg>
  );
}

/* ---------- hero graphic ---------- */

function HeroArt() {
  return (
    <svg
      viewBox="0 0 560 380"
      role="img"
      aria-label="Illustration: course descriptions and university requirements are compared and produce a fit score of 82 percent"
      className="block h-auto w-full"
    >
      <defs>
        <pattern id="mdots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#fff" fillOpacity=".14" />
        </pattern>
      </defs>
      <rect width="560" height="380" rx="24" fill="url(#mdots)" />

      {/* Your courses card */}
      <g transform="translate(24 40) rotate(-3 80 80)">
        <rect width="170" height="150" rx="14" fill="#fff" />
        <text x="16" y="28" fontSize="13" fontWeight="800" fill="#14201c">Your courses</text>
        <rect x="16" y="42" width="110" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="56" width="136" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="70" width="92" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="84" width="124" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="106" width="62" height="24" rx="12" fill="#e4f2ed" />
        <text x="47" y="122" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f6b54">PDF</text>
        <circle cx="146" cy="118" r="12" fill="#f4b942" />
        <path d="M146 124v-11m0 0-4 4m4-4 4 4" fill="none" stroke="#241a00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Requirements card */}
      <g transform="translate(24 210) rotate(2 80 60)">
        <rect width="170" height="130" rx="14" fill="#fff" />
        <text x="16" y="28" fontSize="13" fontWeight="800" fill="#14201c">Requirements</text>
        <g fill="none" stroke="#0f6b54" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 46 4 4 7-8" />
          <path d="m18 70 4 4 7-8" />
          <path d="m18 94 4 4 7-8" />
        </g>
        <rect x="40" y="43" width="100" height="6" rx="3" fill="#d9e0dd" />
        <rect x="40" y="67" width="116" height="6" rx="3" fill="#d9e0dd" />
        <rect x="40" y="91" width="80" height="6" rx="3" fill="#d9e0dd" />
      </g>

      {/* flow lines */}
      <path d="M206 120 C 260 120, 270 190, 322 190" fill="none" stroke="#f4b942" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 11" />
      <path d="M206 276 C 260 276, 270 200, 322 192" fill="none" stroke="#f4b942" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 11" />

      {/* gauge */}
      <g transform="translate(430 190)">
        <circle r="92" fill="#fff" fillOpacity=".08" />
        <circle r="64" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="14" />
        <circle r="64" fill="none" stroke="#f4b942" strokeWidth="14" strokeLinecap="round" strokeDasharray="330 402" transform="rotate(-90)" />
        <text y="8" textAnchor="middle" fontSize="42" fontWeight="800" fill="#fff">82%</text>
        <text y="30" textAnchor="middle" fontSize="13" fill="#fff" fillOpacity=".8">fit</text>
      </g>
      <g transform="translate(372 322)">
        <rect width="116" height="28" rx="14" fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".3" />
        <text x="58" y="19" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">Sample preview</text>
      </g>
    </svg>
  );
}

/* ---------- data ---------- */

const steps = [
  {
    icon: <UploadIcon />,
    title: "Upload your course descriptions",
    text: "Add the course descriptions or module handbook pages from your Bachelor's degree, for example as PDF files.",
  },
  {
    icon: <PasteIcon />,
    title: "Paste the program requirements",
    text: "Copy the admission requirements from the German university's website into a text field.",
  },
  {
    icon: <ResultIcon />,
    title: "See your fit",
    text: "Get a clear report showing which requirements you meet, which you almost meet, and where the gaps are.",
  },
];

const features = [
  {
    icon: <ResultIcon />,
    title: "A fit score per requirement",
    text: "Every requirement of the program gets its own result, so you see the full picture and not just one number.",
  },
  {
    icon: <MapIcon />,
    title: "Course-by-course mapping",
    text: "See which of your courses count toward which requirement, and how many ECTS each one contributes.",
  },
  {
    icon: <GapIcon />,
    title: "A clear gap report",
    text: "Find out which topics or credits are missing before you apply, while there is still time to act.",
  },
  {
    icon: <BookIcon />,
    title: "Built on your ECTS values",
    text: "Matching uses the same credit conversion as the calculators on this site, so your numbers stay consistent.",
  },
];

type Status = "Met" | "Almost there" | "Gap";
const rows: { area: string; need: number; have: number; status: Status }[] = [
  { area: "Mathematics", need: 20, have: 24, status: "Met" },
  { area: "Programming", need: 20, have: 18, status: "Almost there" },
  { area: "Algorithms and data structures", need: 15, have: 15, status: "Met" },
  { area: "Statistics", need: 10, have: 4, status: "Gap" },
];

const statusStyle: Record<Status, { chip: string; bar: string; mark: string }> = {
  Met: { chip: "bg-tint text-accent", bar: "bg-accent", mark: "✓" },
  "Almost there": { chip: "bg-gold/25 text-ink", bar: "bg-gold", mark: "≈" },
  Gap: { chip: "bg-danger/15 text-danger", bar: "bg-danger", mark: "!" },
};

/* ---------- styles ---------- */

const btnBase =
  "inline-flex items-center rounded-full px-[22px] py-3.5 font-bold transition focus-visible:outline-gold motion-reduce:transition-none";
const btnGold = `${btnBase} bg-gold text-[#241a00] hover:-translate-y-px motion-reduce:hover:translate-y-0`;
const btnGhost = `${btnBase} border border-white/40 text-white hover:bg-white/10`;
const sectionTitle = "heading mb-2.5 text-[clamp(1.6rem,3.6vw,2.3rem)] leading-[1.1]";

/* ---------- page ---------- */

export default function MatchingPage() {
  return (
    <>
      {/* Hero */}
      <section className="mt-4 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] border border-white/10 bg-hero px-6 py-9 text-white md:grid-cols-[.95fr_1.05fr] md:gap-2 md:py-12 md:pr-9 md:pl-11">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-[.82rem] font-semibold text-gold">
            <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
            Coming soon
          </span>
          <h1 className="heading mb-[18px] text-[clamp(2rem,4.4vw,3.1rem)] leading-[1.05]">
            Check how well your degree fits a German program.
          </h1>
          <p className="max-w-[44ch] text-[1.08rem] text-white/80">
            Upload the course descriptions from your Bachelor&apos;s, paste the university&apos;s requirements, and see exactly where you match and where you have gaps.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/degree" className={btnGold}>Convert your credits now</Link>
            <a href="#how" className={btnGhost}>See what&apos;s planned</a>
          </div>
        </div>
        <HeroArt />
      </section>

      {/* Why */}
      <section className="mt-16 md:mt-[84px]" aria-labelledby="why-h">
        <h2 id="why-h" className={sectionTitle}>Why this matters</h2>
        <p className="max-w-[62ch] text-muted">
          German universities usually ask for specific subject areas with a minimum number of ECTS, such as mathematics or programming. Checking this by hand means reading module descriptions line by line and comparing them with the requirements. Requirements Matching is being designed to do that comparison for you, so you know where you stand before you spend time and money on an application.
        </p>
      </section>

      {/* How it works */}
      <section id="how" className="mt-16 scroll-mt-24 md:mt-[84px]" aria-labelledby="how-h">
        <h2 id="how-h" className={sectionTitle}>How it will work</h2>
        <p className="mb-9 text-muted">Three steps, from your documents to your result.</p>
        <ol className="grid list-none gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-line pt-7">
              <span className="absolute -top-[19px] left-0 grid size-9 place-items-center rounded-full bg-accent font-extrabold text-accent-ink">
                {i + 1}
              </span>
              <div className="mb-3">{s.icon}</div>
              <h3 className="mb-1.5 text-[1.1rem] font-bold">{s.title}</h3>
              <p className="text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sample report */}
      <section className="mt-16 md:mt-[84px]" aria-labelledby="sample-h">
        <h2 id="sample-h" className={sectionTitle}>What your report could look like</h2>
        <p className="mb-7 max-w-[58ch] text-muted">
          This is an example with made-up numbers, to show the idea. The final design may change.
        </p>
        <div className="rounded-[26px] border border-line bg-surface p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <div>
              <p className="heading text-[1.2rem] tracking-[-0.02em]">MSc Computer Science</p>
              <p className="text-[.9rem] text-muted">Sample university, sample program</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="heading text-[2rem] leading-none text-accent">82%</span>
              <span className="text-[.9rem] leading-tight text-muted">overall<br />fit</span>
            </div>
          </div>

          <ul className="divide-y divide-line">
            {rows.map((r) => {
              const s = statusStyle[r.status];
              const pct = Math.min(100, Math.round((r.have / r.need) * 100));
              return (
                <li key={r.area} className="grid items-center gap-x-6 gap-y-2 py-4 md:grid-cols-[1.2fr_1.4fr_7.5rem]">
                  <div>
                    <p className="font-semibold">{r.area}</p>
                    <p className="text-[.85rem] text-muted">
                      {r.have} of {r.need} ECTS required
                    </p>
                  </div>
                  <div
                    role="img"
                    aria-label={`${r.have} of ${r.need} ECTS matched`}
                    className="h-2.5 overflow-hidden rounded-full bg-tint"
                  >
                    <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[.82rem] font-bold ${s.chip}`}>
                    <span aria-hidden="true">{s.mark}</span>
                    {r.status}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-2 rounded-xl bg-tint p-4 text-[.92rem]">
            <b className="text-accent">Example insight:</b> Statistics is short by 6 ECTS. Your &quot;Probability and Statistics&quot; course covers part of it.
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-16 md:mt-[84px]" aria-labelledby="feat-h">
        <h2 id="feat-h" className={sectionTitle}>What&apos;s planned</h2>
        <p className="mb-7 text-muted">The main parts of Requirements Matching.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="rounded-[22px] border border-line bg-surface p-6">
              <div className="mb-3">{f.icon}</div>
              <h3 className="heading mb-1.5 text-[1.2rem] tracking-[-0.02em]">{f.title}</h3>
              <p className="text-muted">{f.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[66ch] text-[.88rem] text-muted">
          Planned features may change before launch. Your fit result will be guidance only. The university makes the final decision on your application. We will explain how your uploaded documents are handled before this feature opens.
        </p>
      </section>

      {/* CTA */}
      <section className="my-16 rounded-[28px] border border-white/10 bg-hero px-6 py-14 text-center text-white md:my-[84px]">
        <h2 className="heading mb-2.5 text-[clamp(1.7rem,4vw,2.5rem)] leading-[1.1]">Want to know when it opens?</h2>
        <p className="mx-auto max-w-[48ch] text-white/80">
          Follow us on Facebook for launch news, or tell us what you would like this feature to do.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={btnGold}>
            Follow on Facebook
          </a>
          <a href={`mailto:${EMAIL}?subject=Requirements%20Matching%20feedback`} className={btnGhost}>
            Send feedback
          </a>
        </div>
        <p className="mt-6 text-[.9rem] text-white/70">
          In the meantime, try the <Link href="/degree" className="underline underline-offset-2">full degree</Link> or{" "}
          <Link href="/course" className="underline underline-offset-2">single course</Link> calculator.
        </p>
      </section>
    </>
  );
}