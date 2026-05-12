"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Reveal } from "../components/Reveal";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");
    const phone = String(fd.get("phone") ?? "");
    const rig = String(fd.get("rig") ?? "");
    const message = String(fd.get("message") ?? "");
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nRig: ${rig}\n\n${message}`
    );
    const subject = encodeURIComponent(
      `Build inquiry from ${name || "the website"}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section scroll-mt-nav">
      <div className="container grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <span className="section-eyebrow">Visit, call, or write</span>
          <h2 className="text-display mt-4 text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
            Stop in.{" "}
            <span className="text-ember-500">We&apos;re easy to find.</span>
          </h2>
          <p className="mt-5 text-white/70">
            The bay door&apos;s usually up. Coffee&apos;s usually on. Come look
            at the trucks on the lift and let&apos;s figure out what makes sense
            for yours.
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md border border-ember-500/30 bg-ember-500/10 text-ember-500">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                  Shop
                </div>
                <a
                  href={site.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/85 hover:text-white"
                >
                  {site.address.line1}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md border border-ember-500/30 bg-ember-500/10 text-ember-500">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                  Phone
                </div>
                <a
                  href={site.phoneHref}
                  className="text-white/85 hover:text-white"
                >
                  {site.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md border border-ember-500/30 bg-ember-500/10 text-ember-500">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                  Email
                </div>
                <a
                  href={site.emailHref}
                  className="text-white/85 hover:text-white"
                >
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-md border border-ember-500/30 bg-ember-500/10 text-ember-500">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                  Hours
                </div>
                <ul className="space-y-0.5 text-white/85">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-6">
                      <span>{h.day}</span>
                      <span className="text-white/55">{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Henry Off-Road map"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full bg-ink-900 grayscale-[0.4] contrast-110"
            />
          </div>

          <form
            onSubmit={onSubmit}
            className="mt-5 rounded-2xl border border-white/10 bg-ink-900/60 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                placeholder="901-555-0123"
              />
              <Field
                label="What are you running?"
                name="rig"
                placeholder="e.g. 2021 Jeep Wrangler JLU"
                className="sm:col-span-2"
              />
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
                >
                  What do you want to do?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full rounded-md border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-ember-500/60 focus:ring-2 focus:ring-ember-500/20"
                  placeholder="Lift, gearing, armor, repair — tell us about the rig and what you've got in mind."
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-white/45">
                Submitting opens your email client with the message
                pre-filled.
              </p>
              <button type="submit" className="btn-primary">
                {sent ? "Sent — check your email" : "Send Inquiry"}
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-md border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-ember-500/60 focus:ring-2 focus:ring-ember-500/20"
      />
    </div>
  );
}
