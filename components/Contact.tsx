"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

type Fields = { name: string; company: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY: Fields = { name: "", company: "", email: "", message: "" };

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = (f: Fields): Errors => {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = "Please enter your name.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
    if (f.message.trim().length < 10) e.message = "Please add a few more details (10+ characters).";
    return e;
  };

  const update = (key: keyof Fields) => (
    ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFields((prev) => ({ ...prev, [key]: ev.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setFields(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const fieldClass = (key: keyof Fields) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-brand-ink placeholder:text-slate-400 transition-colors focus:border-brand-accent ${
      errors[key] ? "border-red-400" : "border-slate-200"
    }`;

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: intro + contact details */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title={
              <>
                Let&apos;s talk about your <span className="brand-gradient-text">operation</span>
              </>
            }
            subtitle="Tell us where time and cost are leaking. We'll come back with where AI and automation can help — and where they can't."
          />

          <ul className="mt-8 space-y-4 text-brand-ink">
            <li className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <a href={`mailto:${site.email}`} className="font-medium hover:text-brand-accent">
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="font-medium hover:text-brand-accent">
                  {site.phone}
                </a>
              </li>
            )}
            {site.location && (
              <li className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-medium">{site.location}</span>
              </li>
            )}
          </ul>
        </div>

        {/* Right: form */}
        <Reveal y={28}>
          <div className="card sm:p-8">
            {status === "success" ? (
              <div
                className="flex flex-col items-center justify-center py-10 text-center"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="h-14 w-14 text-brand-green" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-bold text-brand-ink">Message sent</h3>
                <p className="mt-2 max-w-sm text-brand-slate">
                  Thanks for reaching out. We&apos;ll be in touch shortly to set up a
                  time to talk.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-secondary mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-brand-ink">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={fields.name}
                        onChange={update("name")}
                        className={fieldClass("name")}
                        placeholder="Jane Doe"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 text-sm text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-brand-ink">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={fields.company}
                        onChange={update("company")}
                        className={fieldClass("company")}
                        placeholder="Acme Foods"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-brand-ink">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={fields.email}
                      onChange={update("email")}
                      className={fieldClass("email")}
                      placeholder="jane@acmefoods.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-sm text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-brand-ink">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={fields.message}
                      onChange={update("message")}
                      className={`${fieldClass("message")} resize-y`}
                      placeholder="Tell us about your operation and what you'd like to improve…"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-sm text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-600" role="alert">
                      Something went wrong sending your message. Please try again or
                      email us directly at {site.email}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-primary brand-gradient w-full disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
