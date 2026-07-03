import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="mb-32">
      <Reveal>
        <SectionHeading label="Experience" title="Where I've Worked" />
      </Reveal>
      <div className="space-y-10">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.period}`} delay={i * 0.1}>
            <div>
              <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold">
                  {job.role}{" "}
                  <span className="text-accent">@ {job.company}</span>
                </h3>
                <span className="text-text-secondary text-sm">{job.period}</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {job.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
