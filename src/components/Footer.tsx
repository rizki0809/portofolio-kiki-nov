import { navLinks, site } from "@/data/site";
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from "./icons";
import { cn, container } from "./ui/styles";

const socials = [
  { label: "GitHub", href: site.github, Icon: GithubIcon, external: true },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon, external: false },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className={cn(container, "py-12")}>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5 rounded-lg">
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-lg bg-slate-900 font-mono text-sm font-semibold text-white"
              >
                K
              </span>
              <span className="text-base font-semibold text-slate-900">
                {site.name}
                <span className="text-blue-600">.</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-slate-500">{site.role}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-1" aria-label="Social links">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-10 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 self-start rounded-lg transition-colors hover:text-slate-900 sm:self-auto"
          >
            Back to top
            <ArrowUpIcon className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
