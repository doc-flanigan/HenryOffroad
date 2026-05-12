import { services } from "@/lib/site";
import { Reveal } from "../components/Reveal";
import {
  Activity,
  ArrowUpFromLine,
  CircleDot,
  ShieldCheck,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  ArrowUpFromLine,
  Activity,
  CircleDot,
  ShieldCheck,
  Stethoscope,
};

export function Services() {
  return (
    <section id="services" className="section scroll-mt-nav">
      <div className="container">
        <Reveal>
          <span className="section-eyebrow">What we do</span>
          <div className="mt-3 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-display max-w-2xl text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
              Full-service 4x4 shop.{" "}
              <span className="text-ember-500">From a tire rotation</span> to a
              ground-up build.
            </h2>
            <p className="max-w-sm text-white/65">
              We don&apos;t just bolt parts on. We spec, install, dial in, and
              stand behind every job that rolls out the bay.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Wrench;
            return (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="card group h-full">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-ember-500/30 bg-ember-500/10 text-ember-500 transition group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-display text-3xl text-white/[0.06] transition group-hover:text-ember-500/30">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {s.blurb}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-white/5 pt-4 text-xs text-white/55">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-ember-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
