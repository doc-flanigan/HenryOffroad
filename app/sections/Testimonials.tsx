import { testimonials, site } from "@/lib/site";
import { Reveal } from "../components/Reveal";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="section scroll-mt-nav border-y border-white/[0.06] bg-ink-900/30"
    >
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">From the customers</span>
              <h2 className="text-display mt-4 max-w-2xl text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
                The reviews{" "}
                <span className="text-ember-500">speak louder</span> than we
                will.
              </h2>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-900/60 px-5 py-4">
              <div className="text-display text-4xl text-ember-500">
                {site.rating.value}
              </div>
              <div>
                <div className="flex text-ember-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4"
                      fill={
                        i < Math.round(site.rating.value)
                          ? "currentColor"
                          : "none"
                      }
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <div className="text-xs text-white/55">
                  {site.rating.count}+ verified reviews
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <figure className="card h-full">
                <Quote className="h-7 w-7 text-ember-500/60" />
                <blockquote className="mt-4 text-lg leading-relaxed text-white/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-white/50">{t.rig}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-xs text-white/45">
            Reviews are paraphrased examples to illustrate the kind of feedback
            we get — see Facebook and Birdeye for the verified record.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
