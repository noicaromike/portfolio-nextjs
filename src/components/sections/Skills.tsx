import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="mb-32">
      <Reveal>
        <SectionHeading label="Skills" title="Tech Stack" />
      </Reveal>
      <div className="grid gap-10 sm:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.name} delay={gi * 0.1}>
            <div>
              <h3 className="text-text-primary mb-4 text-sm font-semibold tracking-widest uppercase">
                {group.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ti) => (
                  <Reveal key={item} delay={ti * 0.05} duration={0.4}>
                    <Tag>{item}</Tag>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
