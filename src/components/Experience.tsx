import { journey } from "@/data/site";
import { Icon } from "./icons";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { cn, container } from "./ui/styles";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-y border-slate-200/70 bg-slate-50/70 py-20 sm:py-28"
    >
      <div className={cn(container, "grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16")}>
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              id="experience"
              eyebrow="Learning journey"
              title="My path into software engineering"
              lead="How a background in mathematics led to building full-stack web applications."
            />
          </div>
        </Reveal>

        <ol className="relative lg:col-span-8">
          {/* Vertical rail */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-px bg-linear-to-b from-blue-300 via-slate-200 to-slate-200"
          />
          {journey.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 60} className="relative pb-8 pl-16 last:pb-0">
              <span
                className={cn(
                  "absolute top-0 left-0 grid size-10 place-items-center rounded-xl border bg-white shadow-sm",
                  step.current
                    ? "border-blue-600 bg-blue-600 text-white shadow-blue-600/25"
                    : "border-slate-200 text-blue-600",
                )}
              >
                <Icon name={step.icon} className="size-[18px]" />
              </span>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-md hover:shadow-blue-900/5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium tracking-wide text-blue-600 uppercase">
                    {String(i + 1).padStart(2, "0")} · {step.phase}
                  </span>
                  {step.current ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
                      Ongoing
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-pretty text-slate-600">{step.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Topics">
                  {step.tags.map((tag) => (
                    <li key={tag} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
