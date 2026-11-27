"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { CheckIcon, SendIcon } from "./icons";
import { buttonClass, cn } from "./ui/styles";

type Fields = { name: string; email: string; message: string };
type FieldName = keyof Fields;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Fields = { name: "", email: "", message: "" };
const MESSAGE_MAX = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Fields): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name should be at least 2 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < 10) errors.message = "Message should be at least 10 characters.";

  return errors;
}

export function ContactForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Fields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = validate(values);
  const showError = (field: FieldName) => (touched[field] || submitted) && errors[field];
  const ids = (field: FieldName) => ({ input: `${uid}-${field}`, error: `${uid}-${field}-error` });

  const update = (field: FieldName) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSent(false);
  };
  const blur = (field: FieldName) => () => setTouched((t) => ({ ...t, [field]: true }));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    const firstInvalid = (Object.keys(EMPTY) as FieldName[]).find((f) => errors[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(ids(firstInvalid).input)}`)?.focus();
      return;
    }

    const subject = `Portfolio inquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);

    setSent(true);
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/[0.03] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          ids={ids("name")}
          error={showError("name")}
        >
          <input
            id={ids("name").input}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            value={values.name}
            onChange={(e) => update("name")(e.target.value)}
            onBlur={blur("name")}
            aria-invalid={Boolean(showError("name"))}
            aria-describedby={showError("name") ? ids("name").error : undefined}
            className={inputClass(Boolean(showError("name")))}
          />
        </Field>

        <Field label="Email" ids={ids("email")} error={showError("email")}>
          <input
            id={ids("email").input}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => update("email")(e.target.value)}
            onBlur={blur("email")}
            aria-invalid={Boolean(showError("email"))}
            aria-describedby={showError("email") ? ids("email").error : undefined}
            className={inputClass(Boolean(showError("email")))}
          />
        </Field>

        <Field
          label="Message"
          ids={ids("message")}
          error={showError("message")}
          className="sm:col-span-2"
          hint={`${values.message.length}/${MESSAGE_MAX}`}
        >
          <textarea
            id={ids("message").input}
            name="message"
            required
            rows={5}
            maxLength={MESSAGE_MAX}
            placeholder="Tell me about the role, project, or idea…"
            value={values.message}
            onChange={(e) => update("message")(e.target.value)}
            onBlur={blur("message")}
            aria-invalid={Boolean(showError("message"))}
            aria-describedby={showError("message") ? ids("message").error : undefined}
            className={cn(inputClass(Boolean(showError("message"))), "min-h-32 resize-y py-3")}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Sending opens your email app with the message pre-filled.
        </p>
        <button type="submit" className={buttonClass("primary", "md", "group w-full sm:w-auto")}>
          Send Message
          <SendIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      <div role="status" aria-live="polite">
        {sent ? (
          <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200">
            <CheckIcon className="mt-0.5 size-4 shrink-0" />
            Thanks for reaching out! Your email app should open with your message — or write to{" "}
            {site.email} directly.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400",
    "transition-[border-color,box-shadow] duration-200 focus:ring-4 focus:outline-none",
    invalid
      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
      : "border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-blue-100",
  );
}

function Field({
  label,
  ids,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  ids: { input: string; error: string };
  error?: string | false;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={ids.input} className="text-sm font-medium text-slate-800">
          {label} <span aria-hidden="true" className="text-blue-600">*</span>
        </label>
        {hint ? <span className="font-mono text-[11px] text-slate-400">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={ids.error} className="mt-2 text-sm text-rose-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
