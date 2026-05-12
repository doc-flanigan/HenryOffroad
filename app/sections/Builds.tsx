import { platforms } from "@/lib/site";
import { Reveal } from "../components/Reveal";
import { ArrowUpRight } from "lucide-react";

export function Builds() {
  return (
    <section
      id="builds"
      className="section scroll-mt-nav border-y border-white/[0.06] bg-ink-900/30"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-grid-32 opacity-30" />
      <div className="container relative">
        <Reveal>
          <span className="section-eyebrow">Platforms we know cold</span>
          <h2 className="text-display mt-4 max-w-3xl text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
            We&apos;ve got the manuals memorized on{" "}
            <span className="text-ember-500">every rig that matters.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i * 0.04, 0.4)}>
              <a
                href="#contact"
                className="group relative flex h-full flex-col justify-between bg-ink-900/70 p-7 transition hover:bg-ink-850"
              >
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-ember-500">
                    Platform {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-display mt-3 text-2xl leading-tight">
                    {p.name}
                  </div>
                </div>
                <div className="mt-10 flex items-center justify-between text-sm text-white/55">
                  <span>{p.note}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember-500" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-sm text-white/55">
            Don&apos;t see your rig?{" "}
            <a
              href="#contact"
              className="text-ember-500 underline-offset-4 hover:underline"
            >
              Tell us what you&apos;re running
            </a>{" "}
            — we work on most domestic and Toyota 4x4 platforms, classic and
            new.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
