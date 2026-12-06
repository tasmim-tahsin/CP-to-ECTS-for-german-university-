const FACEBOOK_URL = "https://www.facebook.com/share/1BKjYEU5Ab/";
const EMAIL = "tahsinniyan@gmail.com";

const pill =
  "inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-[9px] text-[.95rem] transition-colors hover:border-accent hover:text-accent motion-reduce:transition-none";

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-line pt-7">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-[34ch]">
          <strong className="text-[1.05rem] tracking-tight">ECTS Converter</strong>
          <p className="mt-1.5 text-[.9rem] text-muted">
            Free credit conversion tools for Bangladeshi students applying to German universities.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2.5">
          <a className={pill} href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor" className="flex-none text-accent">
              <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
            </svg>
            <span>Follow us on Facebook</span>
          </a>
          <a className={pill} href={`mailto:${EMAIL}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-none text-accent">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span>{EMAIL}</span>
          </a>
        </div>
      </div>
      <p className="mt-6 mb-2 border-t border-line pt-4 text-[.8rem] text-muted">
        &copy; {new Date().getFullYear()} ECTS Converter. Results are estimates; always confirm with the university you apply to.
      </p>
    </footer>
  );
}
