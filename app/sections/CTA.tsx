import { site } from "@/lib/site";
import { Reveal } from "../components/Reveal";
import { ArrowRight, Phone } from "lucide-react";

export function CTA() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ember-500/25 bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-10 sm:p-14">
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-ember-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-ember-600/15 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-grid-32 opacity-25" />

            <div className="relative grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-8">
                <span className="section-eyebrow">Got a build in mind?</span>
                <h2 className="text-display mt-4 text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
                  Let&apos;s spec it out.
                </h2>
                <p className="mt-4 max-w-xl text-white/70">
                  Drop in to the shop, call, or send a note — we&apos;ll talk
                  parts, budget, and timeline straight up. No high-pressure
                  upsell, no nonsense.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
                <a href="#contact" className="btn-primary">
                  Send a Message <ArrowRight className="h-4 w-4" />
                </a>
                <a href={site.phoneHref} className="btn-ghost">
                  <Phone className="h-4 w-4 text-ember-500" /> {site.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
