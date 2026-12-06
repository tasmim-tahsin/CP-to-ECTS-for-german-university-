/** Hero illustration: a Bangladeshi transcript converted to ECTS on its way to Germany. */
export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label="Illustration: a Bangladeshi transcript worth 3 credits is converted to 4.86 ECTS on the way from Dhaka to Germany"
      className="block h-auto w-full"
    >
      <defs>
        <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#fff" fillOpacity=".14" />
        </pattern>
        <clipPath id="flagBD"><rect width="56" height="34" rx="6" /></clipPath>
        <clipPath id="flagDE"><rect width="56" height="34" rx="6" /></clipPath>
      </defs>
      <rect width="560" height="440" rx="24" fill="url(#dots)" />

      {/* route Dhaka to Germany */}
      <path d="M110 350 C 150 120, 380 70, 450 120" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
      <path
        className="animate-flow motion-reduce:animate-none"
        d="M110 350 C 150 120, 380 70, 450 120"
        fill="none" stroke="#f4b942" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 13"
      />

      {/* Dhaka */}
      <g transform="translate(82 333)">
        <g clipPath="url(#flagBD)">
          <rect width="56" height="34" fill="#0f6b54" />
          <circle cx="25" cy="17" r="9" fill="#d8232a" />
        </g>
        <rect width="56" height="34" rx="6" fill="none" stroke="#fff" strokeWidth="2" />
      </g>
      <text x="110" y="394" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">Bangladesh</text>

      {/* Germany */}
      <g transform="translate(422 103)">
        <g clipPath="url(#flagDE)">
          <rect width="56" height="12" fill="#161616" />
          <rect y="11.5" width="56" height="12" fill="#d8232a" />
          <rect y="22.5" width="56" height="12" fill="#f4b942" />
        </g>
        <rect width="56" height="34" rx="6" fill="none" stroke="#fff" strokeWidth="2" />
      </g>
      <text x="450" y="160" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">Germany</text>

      {/* transcript card */}
      <g transform="translate(170 270) rotate(-4 85 60)">
        <rect width="170" height="120" rx="14" fill="#fff" />
        <text x="16" y="28" fontSize="13" fontWeight="800" fill="#14201c">Transcript</text>
        <rect x="16" y="42" width="104" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="56" width="134" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="70" width="86" height="6" rx="3" fill="#d9e0dd" />
        <rect x="16" y="88" width="58" height="22" rx="11" fill="#e4f2ed" />
        <text x="45" y="103.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f6b54">3 CP</text>
      </g>

      {/* convert marker */}
      <circle cx="340" cy="296" r="17" fill="#0b3d31" stroke="#f4b942" strokeWidth="2.5" />
      <path d="M332 296h16m-6-6 6 6-6 6" fill="none" stroke="#f4b942" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* ECTS badge */}
      <g transform="translate(350 170)">
        <rect width="180" height="112" rx="18" fill="#f4b942" />
        <text x="18" y="30" fontSize="13" fontWeight="800" fill="#3a2a00">ECTS</text>
        <text x="18" y="76" fontSize="44" fontWeight="800" fill="#1d1500">4.86</text>
        <text x="18" y="97" fontSize="11.5" fill="#3a2a00">8 semesters, 148 credits</text>
      </g>

      {/* chips */}
      <g transform="translate(350 316)">
        <rect width="170" height="32" rx="16" fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".3" />
        <text x="85" y="21" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">30 ECTS per semester</text>
      </g>
      <g transform="translate(372 362)">
        <rect width="148" height="32" rx="16" fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".3" />
        <text x="74" y="21" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">60 ECTS per year</text>
      </g>
    </svg>
  );
}
