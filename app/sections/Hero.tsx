"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { site, stats } from "@/lib/site";

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden pt-32 sm:pt-40">
      {/* Backgrounds */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[url('/topo.svg')] bg-cover opacity-[0.08]" />
        <div className="absolute inset-0 bg-grid-faint bg-grid-32 opacity-[0.35]" />
        <div className="absolute inset-0 bg-topo" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-ember-600/20 blur-[140px]" />
        <div className="absolute -right-32 top-40 h-[26rem] w-[26rem] rounded-full bg-ember-500/10 blur-[140px]" />
      </div>

      <div className="container relative">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/70">
            <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-ember-500" />
            Oakland, TN · Family-run since {site.founded}
          </div>

          <h1 className="text-display text-[2.75rem] leading-[0.95] sm:text-7xl lg:text-[6.5rem]">
            Built for the trail.
            <br />
            <span className="bg-gradient-to-r from-ember-400 via-ember-500 to-ember-700 bg-clip-text text-transparent">
              Tuned for the long haul.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Custom 4x4 builds, lift kits, suspension, armor, and honest repair —
            done right the first time. Jon &ldquo;Henry&rdquo; Patrick and the
            crew have been wrenching on Jeeps, Tacos, Broncos, and trucks of
            every flavor since the doors opened in {site.founded}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">
              Start a Build <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" className="btn-ghost">
              See What We Do
            </a>
            <a
              href={site.phoneHref}
              className="ml-1 flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
            >
              <Phone className="h-4 w-4 text-ember-500" /> {site.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <Stars value={site.rating.value} />
              <span className="font-semibold text-white">
                {site.rating.value}
              </span>{" "}
              <span>· {site.rating.count}+ reviews</span>
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <MapPin className="h-4 w-4 text-ember-500" />
              {site.address.line1}, {site.address.city}, {site.address.state}
            </a>
          </div>
        </motion.div>

        {/* Stats card */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] sm:mt-24 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="relative bg-ink-900/60 p-6 sm:p-7"
            >
              <div className="text-display text-4xl text-ember-500 sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/55">
                {s.label}
              </div>
            </div>
          ))}
          <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px hairline" />
        </motion.div>
      </div>
    </section>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-ember-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4"
          fill={i < Math.round(value) ? "currentColor" : "none"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}
