import { principles } from "@/data/site";
import { Icon } from "./icons";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { container } from "./ui/styles";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-16 py-20 sm:py-28">
      <div className={container}>
        <Reveal>
          <SectionHeader
            id="approach"
            eyebrow="Development approach"
            title="How I build software"
            lead="The principles I bring to every project — whether I'm shaping an interface or designing an API."
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 70} className="flex">
              <div className="group flex w-full gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-blue-900/5 sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
