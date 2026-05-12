import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Builds } from "./sections/Builds";
import { Process } from "./sections/Process";
import { Testimonials } from "./sections/Testimonials";
import { CTA } from "./sections/CTA";
import { Contact } from "./sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Builds />
      <Process />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
