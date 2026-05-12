import { brands } from "@/lib/site";

export function Marquee() {
  const loop = [...brands, ...brands];
  return (
    <section
      aria-label="Brands we install"
      className="relative border-y border-white/[0.07] bg-ink-900/40 py-8"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-950 to-transparent" />

      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {loop.map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="text-display text-2xl tracking-wider text-white/40 transition hover:text-ember-500"
            >
              {b}
              <span className="ml-12 text-ember-500/30">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
