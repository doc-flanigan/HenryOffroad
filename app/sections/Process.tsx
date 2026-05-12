import { process } from "@/lib/site";
import { Reveal } from "../components/Reveal";

export function Process() {
  return (
    <section id="process" className="section scroll-mt-nav">
      <div className="container">
        <Reveal>
          <span className="section-eyebrow">How it works</span>
          <h2 className="text-display mt-4 max-w-3xl text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
            Straightforward.{" "}
            <span className="text-ember-500">No surprises.</span>
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px hairline lg:block"
          />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.07}>
              <div className="relative">
                <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-ember-500/40 bg-ink-950 text-ember-500 shadow-[0_0_24px_-6px_rgba(245,158,11,0.5)]">
                  <span className="text-display text-lg">{p.step}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
