import type { Project } from "@/data/site";
import { cn } from "./ui/styles";

/** Lightweight UI mockups used as project thumbnails (no image assets needed). */
export function ProjectPreview({ type }: { type: Project["preview"] }) {
  return type === "booking" ? <BookingPreview /> : <ApiPreview />;
}

const reservations = [
  { id: "#1042", cake: "Chocolate Fudge", pickup: "14 Dec", status: "Pending" },
  { id: "#1041", cake: "Red Velvet", pickup: "13 Dec", status: "Approved" },
  { id: "#1040", cake: "Strawberry Shortcake", pickup: "12 Dec", status: "Approved" },
  { id: "#1039", cake: "Black Forest", pickup: "12 Dec", status: "Declined" },
] as const;

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Declined: "bg-rose-50 text-rose-700 ring-rose-200",
} as const;

function BookingPreview() {
  return (
    <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-slate-50 to-white px-5 pt-6 sm:px-8 sm:pt-8">
      <div className="h-full rounded-t-xl border border-b-0 border-slate-200 bg-white shadow-lg shadow-slate-900/5 transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
          <span className="text-[11px] font-semibold text-slate-900">
            HadishCake <span className="font-normal text-slate-400">/ Admin</span>
          </span>
          <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
            1 pending
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 px-4 pt-3">
          {[
            ["Pending", "1"],
            ["Approved", "2"],
            ["Declined", "1"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-slate-100 bg-slate-50/80 px-2.5 py-1.5">
              <div className="text-[9.5px] text-slate-500">{label}</div>
              <div className="text-sm font-semibold text-slate-900">{value}</div>
            </div>
          ))}
        </div>
        <ul className="px-4 pt-2">
          {reservations.map((r) => (
            <li
              key={r.id}
              className="flex items-center gap-3 border-b border-slate-100 py-2 text-[10.5px] last:border-0"
            >
              <span className="font-mono text-slate-400">{r.id}</span>
              <span className="min-w-0 flex-1 truncate font-medium text-slate-800">{r.cake}</span>
              <span className="hidden text-slate-500 min-[400px]:inline">Pickup {r.pickup}</span>
              <span
                className={cn("rounded-full px-2 py-0.5 text-[9.5px] font-medium ring-1", statusStyles[r.status])}
              >
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ApiPreview() {
  return (
    <div className="absolute inset-0 bg-linear-to-br from-slate-100 via-blue-50 to-white px-5 pt-6 sm:px-8 sm:pt-8">
      <div className="h-full rounded-t-xl border border-b-0 border-slate-800 bg-slate-950 font-mono text-[10.5px] leading-[1.65] shadow-lg shadow-slate-900/20 transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-300">GET</span>
          <span className="min-w-0 truncate text-slate-300">/api/transactions?type=expense</span>
          <span className="ml-auto shrink-0 text-emerald-400">200 OK</span>
        </div>
        <div className="px-4 py-3">
          <div className="truncate text-slate-500">
            Authorization: <span className="text-slate-400">Bearer eyJhbGciOiJIUzI1NiIs…</span>
          </div>
          <div className="mt-2 text-slate-400">
            {"{"}
            <div className="pl-3">
              <span className="text-sky-300">&quot;data&quot;</span>: [{"{"}
              <div className="pl-3">
                <span className="text-sky-300">&quot;id&quot;</span>:{" "}
                <span className="text-emerald-300">&quot;txn_8f2c&quot;</span>,{" "}
                <span className="text-sky-300">&quot;amount&quot;</span>:{" "}
                <span className="text-amber-300">-45.00</span>,
              </div>
              <div className="pl-3">
                <span className="text-sky-300">&quot;category&quot;</span>:{" "}
                <span className="text-emerald-300">&quot;Groceries&quot;</span>,
              </div>
              <div className="pl-3">
                <span className="text-sky-300">&quot;account&quot;</span>:{" "}
                <span className="text-emerald-300">&quot;Main Wallet&quot;</span>
              </div>
              {"}"}],
            </div>
            <div className="pl-3">
              <span className="text-sky-300">&quot;scope&quot;</span>:{" "}
              <span className="text-emerald-300">&quot;owner-only&quot;</span>
            </div>
            {"}"}
          </div>
        </div>
      </div>
    </div>
  );
}
