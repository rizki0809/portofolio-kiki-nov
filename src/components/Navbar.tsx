"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { CloseIcon, GithubIcon, LinkedinIcon, MenuIcon } from "./icons";
import { cn, container } from "./ui/styles";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Elevate the bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const ids = ["top", ...navLinks.map((l) => l.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "top" ? "" : entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape or when resizing up to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const elevated = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,box-shadow] duration-300",
          elevated
            ? "border-slate-200/80 bg-white/85 shadow-[0_1px_12px_rgb(15_23_42/0.04)] backdrop-blur-lg"
            : "border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className={cn(container, "flex h-16 items-center justify-between")}>
          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-lg"
            onClick={() => setOpen(false)}
          >
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-lg bg-slate-900 font-mono text-sm font-semibold text-white transition-colors group-hover:bg-blue-600"
            >
              K
            </span>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              {site.name}
              <span className="text-blue-600">.</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 md:flex">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cn(
                      "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active === link.id
                        ? "text-blue-600"
                        : "text-slate-600 hover:text-slate-900",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-px h-px origin-left bg-blue-600 transition-transform duration-300",
                        active === link.id ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
            <span aria-hidden="true" className="mx-2 h-5 w-px bg-slate-200" />
            <SocialIconLink href={site.github} label="GitHub profile">
              <GithubIcon className="size-[18px]" />
            </SocialIconLink>
            <SocialIconLink href={site.linkedin} label="LinkedIn profile">
              <LinkedinIcon className="size-[18px]" />
            </SocialIconLink>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out md:hidden",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className={cn(container, "pt-2 pb-6")}>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? "location" : undefined}
                      className={cn(
                        "flex items-center rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active === link.id
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-700 hover:bg-slate-50",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 border-t border-slate-200 px-2 pt-4">
                <SocialIconLink href={site.github} label="GitHub profile">
                  <GithubIcon className="size-5" />
                </SocialIconLink>
                <SocialIconLink href={site.linkedin} label="LinkedIn profile">
                  <LinkedinIcon className="size-5" />
                </SocialIconLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function SocialIconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
    >
      {children}
    </a>
  );
}
