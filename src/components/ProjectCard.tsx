"use client";

import { useRef } from "react";
import type { Project } from "@/data/site";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  ExpandIcon,
  GithubIcon,
  Icon,
} from "./icons";
import { ProjectPreview } from "./ProjectPreview";
import { buttonClass, cn } from "./ui/styles";

export function ProjectCard({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOnBackdrop = useRef(false);
  const titleId = `${project.slug}-title`;
  const dialogTitleId = `${project.slug}-dialog-title`;

  const openDetails = () => dialogRef.current?.showModal();
  const closeDetails = () => dialogRef.current?.close();

  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.03] transition-all duration-300 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/[0.06]"
    >
      {/* Preview — clicking it opens the detail view */}
      <button
        type="button"
        onClick={openDetails}
        aria-label={`View details for ${project.name}`}
        className="relative block h-56 w-full overflow-hidden border-b border-slate-200 text-left sm:h-60"
      >
        <ProjectPreview type={project.preview} />
        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1.5 text-xs font-medium text-slate-700 opacity-0 shadow-sm ring-1 ring-slate-200 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <ExpandIcon className="size-3.5" />
          Details
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-xs font-medium tracking-wide text-blue-600 uppercase">
          {project.category}
        </p>
        <h3 id={titleId} className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-3 leading-relaxed text-pretty text-slate-600">{project.description}</p>

        <h4 className="mt-6 text-xs font-semibold tracking-wide text-slate-900 uppercase">
          Key features
        </h4>
        <ul className="mt-3 space-y-2">
          {project.keyFeatures.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm text-slate-600">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-blue-600" />
              {feature}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={openDetails}
            className="group/details ml-auto inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            View details
            <ArrowRightIcon className="size-4 transition-transform group-hover/details:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Detail dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onPointerDown={(e) => {
          pointerDownOnBackdrop.current = e.target === dialogRef.current;
        }}
        onClick={(e) => {
          if (pointerDownOnBackdrop.current && e.target === dialogRef.current) closeDetails();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 text-slate-600 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-5 backdrop-blur sm:px-8">
          <div>
            <p className="font-mono text-xs font-medium tracking-wide text-blue-600 uppercase">
              {project.category}
            </p>
            <h3 id={dialogTitleId} className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeDetails}
            aria-label="Close project details"
            className="-mr-2 grid size-10 shrink-0 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-9 px-6 py-7 sm:px-8">
          <section aria-label="Overview" className="space-y-3 leading-relaxed text-pretty">
            {project.details.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section>
            <h4 className="text-sm font-semibold text-slate-900">{project.details.flow.title}</h4>
            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {project.details.flow.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
                    <span className="font-mono text-[10px] text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </span>
                  {i < project.details.flow.steps.length - 1 ? (
                    <ArrowRightIcon className="size-3.5 text-slate-300" />
                  ) : null}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="text-sm font-semibold text-slate-900">Highlights</h4>
            <ul
              className={cn(
                "mt-4 grid gap-3 sm:grid-cols-2",
                project.details.highlights.length === 3 && "lg:grid-cols-3",
              )}
            >
              {project.details.highlights.map((h) => (
                <li key={h.title} className="rounded-xl border border-slate-200 p-4">
                  <span className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon name={h.icon} className="size-[18px]" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-slate-900">{h.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{h.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="text-sm font-semibold text-slate-900">Features</h4>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              {project.details.featureGroups.map((group) => (
                <div key={group.title}>
                  <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">{group.title}</p>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-blue-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-sm font-semibold text-slate-900">Tech stack</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
          <ProjectLinks project={project} />
        </div>
      </dialog>
    </article>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <a
        href={project.links.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} source code on GitHub`}
        className={buttonClass("secondary", "sm")}
      >
        <GithubIcon className="size-4" />
        GitHub
      </a>
      {project.links.demo ? (
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} live demo`}
          className={buttonClass("primary", "sm")}
        >
          Live Demo
          <ArrowUpRightIcon className="size-4" />
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Live demo coming soon"
          className={buttonClass("primary", "sm", "opacity-50")}
        >
          Live Demo
          <span className="sr-only"> (coming soon)</span>
          <ArrowUpRightIcon className="size-4" />
        </button>
      )}
    </>
  );
}
