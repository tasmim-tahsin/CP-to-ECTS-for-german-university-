"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/degree", label: "Full degree", short: "Degree" },
  { href: "/course", label: "Single course", short: "Course" },
  { href: "/matching", label: "Requirements Matching", short: "Matching" },
];

/** Brand mark: a dotted route from a credit point to its ECTS value. */
function LogoMark() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className="size-9 flex-none">
      <rect width="36" height="36" rx="11" fill="var(--hero)" />
      <path
        d="M9 26 C 11 12, 21 9, 27 12"
        fill="none"
        stroke="#f4b942"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="0.5 4.6"
      />
      <circle cx="9" cy="26" r="3" fill="#fff" />
      <circle cx="27" cy="12" r="4" fill="#f4b942" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-[max(0.75rem,env(safe-area-inset-top))] z-50 mb-4">
      <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-surface/80 py-2 pr-2 pl-2.5 shadow-[0_10px_30px_-14px_rgba(11,61,49,0.35)] backdrop-blur-md sm:pl-3">
        <Link
          href="/"
          aria-label="ECTS Converter, home"
          aria-current={pathname === "/" ? "page" : undefined}
          className="group flex items-center gap-2.5 rounded-full"
        >
          <LogoMark />
          <span className="flex flex-col leading-none">
            <span className="heading text-[1.05rem] tracking-[-0.02em]">ECTS Converter</span>
            <span className="mt-1 hidden text-[.72rem] text-muted sm:block">Bangladesh to Germany</span>
          </span>
        </Link>

        <nav aria-label="Main" className="flex gap-1 rounded-full bg-page p-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={
                  "rounded-full px-3 py-2 text-[.88rem] font-semibold transition-colors motion-reduce:transition-none sm:px-4 " +
                  (active
                    ? "bg-accent text-accent-ink"
                    : "text-muted hover:bg-tint hover:text-ink")
                }
              >
                <span className="sm:hidden">{l.short}</span>
                <span className="hidden sm:inline">{l.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}