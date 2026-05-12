"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <span className="text-display text-xl leading-none tracking-wider sm:text-2xl">
            Henry <span className="text-ember-500">Off Road</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-white/70 transition hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-ember-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="text-sm font-semibold tracking-wide text-white/80 hover:text-white"
          >
            <Phone className="mr-1.5 inline h-4 w-4 text-ember-500" />
            {site.phone}
          </a>
          <a href="#contact" className="btn-primary">
            Start a Build
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="rounded-md border border-white/10 p-2 text-white/80 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink-950 lg:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href={site.phoneHref}
              className="rounded-md px-3 py-3 text-sm font-semibold text-ember-500"
            >
              <Phone className="mr-2 inline h-4 w-4" />
              {site.phone}
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2"
            >
              Start a Build
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span
      aria-hidden
      className="grid h-10 w-10 place-items-center rounded-md border border-ember-500/40 bg-gradient-to-br from-ember-500/15 to-transparent text-ember-500"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 18h2l1-3h12l1 3h2" />
        <path d="M5 15l1.5-5a2 2 0 0 1 1.9-1.4h7.2A2 2 0 0 1 17.5 10L19 15" />
        <circle cx="7.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="18" r="2.5" />
      </svg>
    </span>
  );
}
