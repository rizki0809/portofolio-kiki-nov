import { skillGroups } from "@/data/site";
import { Icon } from "./icons";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { cn, container } from "./ui/styles";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-y border-slate-200/70 bg-slate-50/70 py-20 sm:py-28"
    >
      <div className={container}>
        <Reveal>
          <SectionHeader
            id="skills"
            eyebrow="Skills"
            title="Technical toolkit"
            lead="The technologies I use to design, build, and ship web applications — from the interface down to the database."
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal as="li" key={group.title} delay={i * 80} className="flex">
              <article className="group flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon name={group.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{group.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[13px] font-medium text-slate-700",
                        "transition-colors hover:border-slate-300 hover:bg-white",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
