import { Icon } from "./icons";

const CODE = `@Controller('reservations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReservationsController {
  constructor(
    private readonly reservations: ReservationsService,
  ) {}

  @Patch(':id/status')
  @Roles(Role.Admin)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.reservations.updateStatus(id, dto);
  }
}`;

const KEYWORDS = new Set(["export", "class", "private", "readonly", "return", "constructor", "this"]);
const TOKEN = /(@\w+)|('[^']*')|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_@']+)/g;

/** Tiny highlighter tuned for the static snippet above. */
function highlight(line: string) {
  const out: { text: string; className: string }[] = [];
  for (const match of line.matchAll(TOKEN)) {
    const [text, decorator, str, ident] = match;
    let className = "text-slate-400";
    if (decorator) className = "text-amber-300";
    else if (str) className = "text-emerald-300";
    else if (ident) {
      const next = line[(match.index ?? 0) + text.length];
      if (KEYWORDS.has(ident)) className = "text-violet-300";
      else if (/^[A-Z]/.test(ident)) className = "text-sky-300";
      else if (next === "(") className = "text-blue-300";
      else className = "text-slate-200";
    } else if (/^\s+$/.test(text)) className = "";
    out.push({ text, className });
  }
  return out;
}

const lines = CODE.split("\n").map(highlight);

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl min-w-0 motion-safe:animate-fade-up lg:mx-0">
      {/* Soft glow behind the editor */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-tr from-blue-200/50 via-sky-100/40 to-transparent blur-2xl"
      />

      <figure
        aria-label="Code editor showing a NestJS controller with authentication guards"
        className="overflow-hidden rounded-2xl bg-slate-950 shadow-2xl ring-1 shadow-slate-900/20 ring-slate-900/10"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-4 border-b border-white/10 bg-slate-900/80 px-4">
          <div className="flex gap-1.5 py-3.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-slate-600" />
            <span className="size-2.5 rounded-full bg-slate-600" />
            <span className="size-2.5 rounded-full bg-slate-600" />
          </div>
          <div className="flex min-w-0 font-mono text-[11px]">
            <span className="truncate border-b-2 border-blue-400 px-3 py-3 text-slate-200">
              reservations.controller.ts
            </span>
            <span className="hidden truncate px-3 py-3 text-slate-500 sm:block">
              schema.prisma
            </span>
          </div>
        </div>

        {/* Code */}
        <pre className="overflow-x-auto py-4 font-mono text-[11px] leading-[1.7] sm:text-[12.5px]">
          <code>
            {lines.map((tokens, i) => (
              <div key={i} className="flex pr-6">
                <span
                  aria-hidden="true"
                  className="w-10 shrink-0 pr-4 text-right text-slate-600 select-none"
                >
                  {i + 1}
                </span>
                <span>
                  {tokens.map((t, j) => (
                    <span key={j} className={t.className}>
                      {t.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>

        {/* Status bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-slate-900/80 px-4 py-2 font-mono text-[10.5px] text-slate-400">
          <span>TypeScript · NestJS</span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            0 problems
          </span>
        </div>
      </figure>

      {/* Floating detail cards (decorative) */}
      <div
        aria-hidden="true"
        className="absolute -top-5 right-3 hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur sm:flex lg:-right-6"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-blue-50 text-blue-600">
          <Icon name="database" className="size-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-semibold text-slate-900">PostgreSQL · Prisma</span>
          <span className="flex items-center gap-1 text-[11px] text-slate-500">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Connected
          </span>
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-6 left-3 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 font-mono shadow-lg shadow-slate-900/5 backdrop-blur sm:flex lg:-left-8"
      >
        <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-blue-700">
          PATCH
        </span>
        <span className="text-[11px] text-slate-600">/reservations/:id/status</span>
        <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
          200 OK
        </span>
      </div>
    </div>
  );
}
