export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none";

const buttonVariants = {
  primary:
    "bg-blue-600 text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25",
  secondary:
    "border border-slate-300 bg-white text-slate-900 shadow-xs hover:border-slate-400 hover:bg-slate-50",
  subtle: "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900",
} as const;

const buttonSizes = {
  md: "h-12 rounded-xl px-6 text-sm",
  sm: "h-10 rounded-lg px-4 text-sm",
} as const;

export function buttonClass(
  variant: keyof typeof buttonVariants = "primary",
  size: keyof typeof buttonSizes = "md",
  className?: string,
) {
  return cn(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
