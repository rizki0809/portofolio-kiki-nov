import { Icon, type IconName } from "./icons";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { cn, container } from "./ui/styles";

const facts = [
  { label: "Education", value: "Mathematics, Universitas Gadjah Mada (UGM)" },
  { label: "Focus", value: "Full-stack web development" },
  { label: "Core stack", value: "TypeScript · Next.js · NestJS · PostgreSQL" },
  { label: "Currently", value: "Building full-stack projects & deepening backend skills" },
];

const strengths: { title: string; icon: IconName }[] = [
  { title: "Critical thinking", icon: "lightbulb" },
  { title: "Problem solving", icon: "braces" },
  { title: "Always learning", icon: "trendingUp" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 py-20 sm:py-28">
      <div className={cn(container, "grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16")}>
        <Reveal className="lg:col-span-7">
          <SectionHeader
            id="about"
            eyebrow="About me"
            title="From mathematics to modern web development"
          />
          <div className="mt-6 space-y-5 text-base leading-relaxed text-pretty text-slate-600 sm:text-lg">
            <p>
              I&apos;m Muhammad Rizki Hardita, also known as Kiki, a <strong className="font-semibold text-slate-900">Mathematics graduate
              from Universitas Gadjah Mada (UGM)</strong> with a strong interest in software
              engineering and web development. Mathematics trained me to think critically, reason
              precisely, and break complex problems into manageable pieces — skills I apply every
              time I write code.
            </p>
            <p>
              Today I build full-stack web applications and keep improving across both the frontend
              and the backend. I care about creating applications that are{" "}
              <strong className="font-semibold text-slate-900">
                reliable, scalable, and genuinely user-friendly
              </strong>{" "}
              — from a clean, responsive interface to a secure, well-structured API.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {strengths.map((s) => (
              <li
                key={s.title}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name={s.icon} className="size-4" />
                </span>
                {s.title}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={120}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.03] sm:p-8">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-slate-400 uppercase">
              At a glance
            </p>
            <dl className="mt-6 divide-y divide-slate-100">
              {facts.map((f) => (
                <div key={f.label} className="py-4 first:pt-0 last:pb-0">
                  <dt className="text-xs font-medium text-slate-500">{f.label}</dt>
                  <dd className="mt-1 text-[15px] font-medium text-slate-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
