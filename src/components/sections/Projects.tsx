import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="mb-32">
      <Reveal>
        <SectionHeading label="Projects" title="Things I've Built" />
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="border-border hover:border-accent/50 flex flex-col rounded-xl border bg-surface p-6 transition-colors">
              <h3 className="mb-2 text-lg font-semibold">{project.title}</h3>
              <p className="text-text-secondary mb-4 flex-1 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
