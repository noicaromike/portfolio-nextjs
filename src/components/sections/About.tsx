import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { about } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="mb-32">
      <Reveal>
        <SectionHeading label="About" title="About Me" />
      </Reveal>
      <Reveal delay={0.15}>
        <div className="border-border border-l-2 pl-6">
          <p className="text-text-secondary max-w-3xl text-lg leading-relaxed">
            {about}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
