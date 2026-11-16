export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="shrink-0 px-6 text-sm uppercase tracking-[0.25em] text-ink/80">
            {t} <span className="pl-12 text-line">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}