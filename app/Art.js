// Ilustrasi garis ala gambar tangan, sesuai gaya feed Lahbirukopi.
export function Star({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="7" strokeLinecap="round">
      <path d="M20 5v30M7 12.5l26 15M7 27.5l26-15" />
    </svg>
  );
}

export function Cup({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 260 230" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
      style={{ filter: "url(#wobbleSm)" }}>
      <path d="M96 62c-12-14 12-20 0-38" />
      <path d="M130 66c-12-14 12-20 0-42" />
      <path d="M164 62c-12-14 12-20 0-38" />
      <ellipse cx="130" cy="96" rx="78" ry="16" />
      <path d="M52 96v26c0 40 32 66 78 66s78-26 78-66V96" />
      <path d="M208 108c36-4 40 44 0 48" />
      <ellipse cx="130" cy="202" rx="108" ry="14" />
    </svg>
  );
}
