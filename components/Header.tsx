
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/degree", label: "Full degree", short: "Degree" },
  { href: "/course", label: "Single course", short: "Course" },
  { href: "/vpd", label: "VPD Calculator", short: "VPD" },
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-[max(0.75rem,env(safe-area-inset-top))] z-50 mb-4">
      <div className="relative rounded-2xl border border-line bg-surface/80 shadow-[0_10px_30px_-14px_rgba(11,61,49,0.35)] backdrop-blur-md sm:rounded-full">

        {/* Main Header */}
        <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-2.5 sm:pl-3">

          {/* Logo */}
          <Link
            href="/"
            aria-label="ECTS Converter, home"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-2.5 rounded-full"
          >
            <LogoMark />
            <span className="flex flex-col leading-none">
              <span className="heading text-[1.05rem] tracking-[-0.02em]">
                ECTS Converter
              </span>
              <span className="mt-1 hidden text-[.72rem] text-muted sm:block">
                Bangladesh to Germany
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main"
            className="hidden gap-1 rounded-full bg-page p-1 sm:flex"
          >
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
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-tint sm:hidden"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-6"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-6"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-line px-3 py-3 sm:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => {
                const active = pathname === l.href;

                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={
                      "rounded-xl px-4 py-3 text-sm font-semibold transition-colors " +
                      (active
                        ? "bg-accent text-accent-ink"
                        : "text-muted hover:bg-tint hover:text-ink")
                    }
                  >
                    {l.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
