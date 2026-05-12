import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-white/10 bg-ink-900">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-display text-2xl tracking-wider">
            Henry <span className="text-ember-500">Off Road</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            Custom 4x4 builds, lifts, suspension, armor, and honest repair —
            done right the first time. Family-run out of Oakland, TN since{" "}
            {site.founded}.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-white/70 transition hover:border-ember-500/50 hover:text-ember-500"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-white/70 transition hover:border-ember-500/50 hover:text-ember-500"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-ember-500">
            Visit
          </div>
          <a
            href={site.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-start gap-2 text-sm text-white/70 hover:text-white"
          >
            <MapPin className="mt-0.5 h-4 w-4 text-ember-500" />
            <span>
              {site.address.line1}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </span>
          </a>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-ember-500">
            Contact
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 text-white/70 hover:text-white"
            >
              <Phone className="h-4 w-4 text-ember-500" /> {site.phone}
            </a>
            <a
              href={site.emailHref}
              className="flex items-center gap-2 text-white/70 hover:text-white"
            >
              <Mail className="h-4 w-4 text-ember-500" /> {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="tracking-wide">
            Family-owned · Oakland, Tennessee · Open since {site.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
