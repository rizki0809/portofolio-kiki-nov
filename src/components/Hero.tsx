import { site } from "@/data/site";
import { HeroVisual } from "./HeroVisual";
import { ArrowRightIcon, GithubIcon, LinkedinIcon } from "./icons";
import { buttonClass, cn, container } from "./ui/styles";

const coreStack = ["TypeScript", "Next.js", "NestJS", "PostgreSQL"];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-36 lg:pt-40 lg:pb-32"
    >
      {/* Background: faint grid fading out + soft accent glow */}
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-[-10rem] left-1/2 -z-10 h-[32rem] w-[min(64rem,140vw)] -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl"
      />

      <div
        className={cn(
          container,
          "grid grid-cols-[minmax(0,1fr)] items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 xl:gap-20",
        )}
      >
        <div className="min-w-0 motion-safe:animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 shadow-xs backdrop-blur">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </p>

          <p className="mt-8 font-mono text-sm text-blue-600">Hi, I&apos;m {site.name} —</p>
          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Full-Stack <span className="text-blue-600">Developer</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-slate-600">
            {site.summary}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className={buttonClass("primary", "md", "group")}>
              View My Projects
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className={buttonClass("secondary")}>
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-slate-200/80 pt-6">
            <div className="flex items-center gap-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-10 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <GithubIcon />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-10 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <LinkedinIcon />
              </a>
            </div>
            <span aria-hidden="true" className="hidden h-5 w-px bg-slate-200 sm:block" />
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500">
              <span className="text-slate-400">core stack:</span>
              {coreStack.map((tech, i) => (
                <span key={tech} className="text-slate-700">
                  {tech}
                  {i < coreStack.length - 1 ? <span className="ml-2 text-slate-300">/</span> : null}
                </span>
              ))}
            </p>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
