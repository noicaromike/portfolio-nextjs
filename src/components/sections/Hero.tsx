import Reveal from "@/components/ui/Reveal";
import { personal } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-12 md:flex-row"
    >
      <div className="flex-1">
        <Reveal delay={0}>
          <p className="text-accent mb-4 text-sm font-medium tracking-widest uppercase">
            Hi, my name is
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mb-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {personal.name}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="text-text-secondary mb-4 text-xl sm:text-2xl">
            {personal.tagline}
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-text-secondary mb-8 max-w-lg text-base leading-relaxed">
            I am a web developer focused on building fast, accessible, and
            maintainable web applications with modern technologies.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <a
            href="#contact"
            className="border-accent text-accent hover:bg-accent hover:text-black inline-block rounded-full border px-6 py-3 text-sm font-medium transition-colors"
          >
            Get In Touch
          </a>
        </Reveal>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="bg-gradient-to-br from-accent-subtle to-accent/20 aspect-square w-72 rounded-3xl sm:w-80 lg:w-96">
          <div className="relative flex h-full w-full items-center justify-center p-8">
            <div className="border-border/20 absolute top-6 right-6 h-4 w-4 rounded-full border" />
            <div className="border-border/20 absolute right-12 bottom-12 h-6 w-6 rounded-full border" />
            <div className="border-border/20 absolute top-12 left-6 h-3 w-3 rounded-full border" />
            <svg
              className="text-text-secondary/20 h-24 w-24"
              fill="none"
              stroke="currentColor"
              strokeWidth={0.5}
              viewBox="0 0 24 24"
            >
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
