import type { ReactNode } from "react";
import { cn } from "./styles";

type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeader({ id, eyebrow, title, lead, align = "left" }: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="font-mono text-xs font-medium tracking-[0.18em] text-blue-600 uppercase">
        {eyebrow}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-3 text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-slate-600 sm:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
