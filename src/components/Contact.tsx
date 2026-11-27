import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from "./icons";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { cn, container } from "./ui/styles";

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    Icon: MailIcon,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: site.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: site.github.replace(/^https?:\/\//, ""),
    href: site.github,
    Icon: GithubIcon,
    external: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-slate-200/70 bg-slate-50/70 py-20 sm:py-28"
    >
      <div className={cn(container, "grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16")}>
        <Reveal className="lg:col-span-5">
          <SectionHeader
            id="contact"
            eyebrow="Contact"
            title="Let's Build Something Together"
            lead="Whether you're a recruiter, a company hiring developers, or a collaborator with an idea worth building — I'd love to hear from you. I'm open to full-stack, frontend, and backend opportunities."
          />

          <ul className="mt-8 space-y-3">
            {channels.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-blue-200 hover:shadow-md hover:shadow-blue-900/5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-slate-500">{label}</span>
                    <span className="block truncate text-[15px] font-medium text-slate-900">{value}</span>
                  </span>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
