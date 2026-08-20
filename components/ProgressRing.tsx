"use client";
export function ProgressRing({ pct, size = 132 }: { pct: number; size?: number }) {
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Progres ${pct}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#1F2A40" strokeWidth={stroke} fill="none" />
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#F5B841" strokeWidth={stroke} fill="none"
        strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset .7s cubic-bezier(.2,.7,.2,1)" }} />
      <text x="50%" y="47%" textAnchor="middle" className="display" fill="#E7ECF5"
        fontSize="30" fontWeight="700" dominantBaseline="middle">{pct}%</text>
      <text x="50%" y="63%" textAnchor="middle" fill="#8B97AD" fontSize="10.5"
        className="mono" dominantBaseline="middle">SELESAI</text>
    </svg>
  );
}
