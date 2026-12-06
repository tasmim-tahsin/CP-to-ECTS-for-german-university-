export function DegreeIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="mb-1.5 size-16">
      <polygon points="32,10 61,25 32,40 3,25" fill="var(--accent)" />
      <path d="M15 33v13c0 4 8 9 17 9s17-5 17-9V33l-17 8z" fill="var(--accent)" fillOpacity=".7" />
      <path d="M57 27v18" stroke="#f4b942" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="57" cy="48" r="4" fill="#f4b942" />
    </svg>
  );
}

export function CourseIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="mb-1.5 size-16">
      <path d="M5 14c9-3 19-3 27 3v35c-8-6-18-6-27-3z" fill="var(--accent)" />
      <path d="M59 14c-9-3-19-3-27 3v35c8-6 18-6 27-3z" fill="var(--accent)" fillOpacity=".7" />
      <path d="M42 8h9v20l-4.5-4.5L42 28z" fill="#f4b942" />
    </svg>
  );
}
