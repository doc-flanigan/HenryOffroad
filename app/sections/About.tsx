import { Reveal } from "../components/Reveal";
import { site } from "@/lib/site";
import { Wrench, Hammer, Compass } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section scroll-mt-nav">
      <div className="container grid items-start gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <span className="section-eyebrow">About the shop</span>
          <h2 className="text-display mt-4 text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
            Wrenched by people who actually{" "}
            <span className="text-ember-500">wheel.</span>
          </h2>
          <p className="mt-6 text-white/70">
            Henry Off-Road was started in {site.founded} by {site.founder} —
            born out of a garage habit that turned into a real shop, and a
            reputation built one rig at a time. Two decades of hands-on
            experience, an honest diagnosis, and a finished build you can trust
            on the trail and the highway.
          </p>
          <p className="mt-4 text-white/70">
            We work on every flavor of 4x4 — Jeep, Toyota, Ford, Ram, Chevy —
            from a clean leveling kit and a set of tires to ground-up custom
            builds with armor, gearing, and long-travel suspension. If it ought
            to flex, we&apos;ll make it flex right.
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span className="inline-flex items-center gap-2 text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              Family-owned
            </span>
            <span className="inline-flex items-center gap-2 text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              Straight-talk pricing
            </span>
            <span className="inline-flex items-center gap-2 text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              Trail-tested builds
            </span>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.05}>
              <Pillar
                icon={<Wrench className="h-5 w-5" />}
                title="Shop-built, dialed in"
                body="Every install gets torqued to spec, alignments checked, and a road test before you see it. We don't hand back parts — we hand back a finished rig."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Pillar
                icon={<Hammer className="h-5 w-5" />}
                title="Fab when it matters"
                body="Custom bracketry, mounts, and one-off solutions when off-the-shelf parts don't fit your build. TIG and MIG in-house."
              />
            </Reveal>
            <Reveal delay={0.15} className="sm:col-span-2">
              <Pillar
                icon={<Compass className="h-5 w-5" />}
                title="Built for how you actually use it"
                body="Daily-driven mall crawler, weekend overlander, or a serious crawler — we spec the parts to the use case, not the catalog page. No upsell, no bait-and-switch."
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillar({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="card h-full">
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-ember-500/30 bg-ember-500/10 text-ember-500">
        {icon}
      </div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>
    </div>
  );
}
