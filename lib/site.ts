export const site = {
  name: "Henry Off Road",
  shortName: "Henry Off-Road",
  tagline: "Built for the Trail. Tuned for the Long Haul.",
  description:
    "Custom 4x4 builds, lift kits, suspension, armor, and expert repair from Jon 'Henry' Patrick and the crew in Oakland, Tennessee.",
  founded: 2017,
  founder: "Jon \"Henry\" Patrick",
  rating: { value: 4.6, count: 25 },
  address: {
    line1: "445 Bowers Rd, Ste 4",
    city: "Oakland",
    state: "TN",
    zip: "38060",
  },
  phone: "901-424-8927",
  phoneHref: "tel:+19014248927",
  email: "Jon@HenryOFFRoad.com",
  emailHref: "mailto:Jon@HenryOFFRoad.com",
  hours: [
    { day: "Monday – Friday", hours: "8:00 AM – 5:00 PM" },
    { day: "Saturday", hours: "By Appointment" },
    { day: "Sunday", hours: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/henryoffroad/",
    instagram: "https://www.instagram.com/henryoffroad_/",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=445+Bowers+Rd+Oakland+TN+38060",
  mapsEmbed:
    "https://www.google.com/maps?q=445+Bowers+Rd+Oakland+TN+38060&output=embed",
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#builds", label: "Builds" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export const services = [
  {
    title: "Custom 4x4 Builds",
    blurb:
      "Stem-to-stern builds. We spec the parts, weld the brackets, dial the geometry, and send you home with a rig that drives as good as it looks.",
    icon: "Wrench",
    bullets: ["Suspension geometry", "Custom fab & welding", "Wiring & lighting"],
  },
  {
    title: "Lift & Leveling Kits",
    blurb:
      "From a clean 2\" level to a 6\" long-arm kit, we install lifts that ride right, clear the tire you want, and hold alignment.",
    icon: "ArrowUpFromLine",
    bullets: ["2\"–6\" lifts", "Coil-overs & shocks", "Driveline correction"],
  },
  {
    title: "Suspension & Steering",
    blurb:
      "Track bars, control arms, sway bars, steering boxes. We chase the death wobble, fix the wandering wheel, and make it feel like new.",
    icon: "Activity",
    bullets: ["Death wobble fix", "Alignments", "Steering upgrades"],
  },
  {
    title: "Wheels, Tires & Gearing",
    blurb:
      "We mount, balance, regear, and re-tune so 37s pull like stockers. Re-gear packages for Dana, AAM, Toyota, and Ford housings.",
    icon: "CircleDot",
    bullets: ["Mount & balance", "Regearing", "Lockers & limited-slip"],
  },
  {
    title: "Armor & Recovery",
    blurb:
      "Bumpers, sliders, skids, and winches installed and wired the right way. Recovery gear that's ready before you need it.",
    icon: "ShieldCheck",
    bullets: ["Winch installs", "Rock sliders & skids", "Recovery setup"],
  },
  {
    title: "Repair & Diagnostics",
    blurb:
      "Drivetrain, electrical, brakes, cooling, leaks. Honest diagnosis, straight talk, and a turnaround that respects your time.",
    icon: "Stethoscope",
    bullets: ["Drivetrain & axles", "Electrical & sensors", "Brakes & cooling"],
  },
];

export const platforms = [
  { name: "Jeep Wrangler JK / JL", note: "Lifts, axles, lockers" },
  { name: "Jeep Gladiator", note: "Builds & gearing" },
  { name: "Toyota Tacoma", note: "Long-travel & armor" },
  { name: "Toyota 4Runner", note: "Overland setups" },
  { name: "Ford Bronco", note: "Mods & tunes" },
  { name: "Ford F-150 / Raptor", note: "Suspension & wheels" },
  { name: "Ram 1500 / 2500", note: "Lifts & leveling" },
  { name: "Chevy / GMC 1500", note: "Lifts, tires, gearing" },
];

export const brands = [
  "Rough Country",
  "BDS Suspension",
  "ICON Vehicle Dynamics",
  "Fox Shocks",
  "Bilstein",
  "ARB",
  "Warn",
  "Method Race Wheels",
  "BFGoodrich",
  "Nitto",
  "Rugged Ridge",
  "Smittybilt",
  "Yukon Gear & Axle",
  "Currie Enterprises",
];

export const process = [
  {
    step: "01",
    title: "Talk it through",
    body: "Stop in, call, or DM. We listen to how you use the truck, what you've got planned, and what you want it to feel like.",
  },
  {
    step: "02",
    title: "Spec the build",
    body: "We put together an honest parts list with options at each price point. No upsells, no parts you don't need.",
  },
  {
    step: "03",
    title: "Build & dial",
    body: "Wrenches in the bay. Everything torqued to spec, alignments checked, and the rig test-driven before you see it.",
  },
  {
    step: "04",
    title: "Roll out & support",
    body: "We follow up after the first hundred miles, button up any settle, and we're here when the next upgrade calls.",
  },
];

export const testimonials = [
  {
    quote:
      "Jon and the crew did a 3\" lift, 35s, and regear on my JL. Drove it home and it tracks straighter than it did stock. These guys do it right.",
    name: "Trevor M.",
    rig: "Jeep Wrangler JL",
  },
  {
    quote:
      "Tried two other shops to fix a death wobble before bringing it to Henry. They diagnosed it in an afternoon and had it sorted by end of week.",
    name: "Sarah K.",
    rig: "Wrangler JK",
  },
  {
    quote:
      "Built my Tacoma overland-ready: sliders, bumper, winch, ARB compressor. Everything mounted clean, wired clean. Worth the drive from Nashville.",
    name: "Mike D.",
    rig: "Toyota Tacoma",
  },
  {
    quote:
      "Friendly shop, fair pricing, and they actually wheel the trucks they build. Hard to find a shop that cares like this one.",
    name: "Cole R.",
    rig: "Ford Bronco",
  },
];

export const stats = [
  { value: "8+", label: "Years on the lift" },
  { value: "20+", label: "Years experience" },
  { value: "500+", label: "Rigs built & serviced" },
  { value: "4.6★", label: "Customer rating" },
];
