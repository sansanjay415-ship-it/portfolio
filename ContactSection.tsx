import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PERSONAL_INFO, PORTFOLIO_CONFIG } from "../data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success" }
  | { type: "unconfigured"; mailtoHref: string }
  | { type: "error"; message: string };

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    const emailTrimmed = formData.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = PORTFOLIO_CONFIG.contactEndpoint.trim();
    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(
      `From: ${formData.name.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`
    )}`;

    if (!endpoint) {
      setStatus({ type: "unconfigured", mailtoHref });
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus({ type: "success" });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message:
          "Could not deliver the message via the configured endpoint. You can send directly using your email client.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="reveal-section relative border-t border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-400">
            Contact
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Let&apos;s connect for internships and collaborations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-surface rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h3 className="font-display text-xl font-semibold text-zinc-100">
                  Direct Channels
                </h3>
                <p className="text-sm text-zinc-400">
                  Reach out directly via email, phone, LinkedIn, or GitHub.
                </p>
              </div>

              <div className="divide-y divide-zinc-800/80">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 py-4">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="group flex min-w-0 items-center gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/10 bg-zinc-900 text-emerald-400">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">Email</p>
                      <p className="truncate text-sm font-medium text-zinc-200 transition-colors group-hover:text-emerald-400">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, "email")}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 py-4">
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="group flex min-w-0 items-center gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/10 bg-zinc-900 text-emerald-400">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">Phone</p>
                      <p className="truncate font-mono text-sm font-medium text-zinc-200 tabular-nums transition-colors group-hover:text-emerald-400">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="py-4">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/10 bg-zinc-900 text-emerald-400">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-500">LinkedIn</p>
                        <p className="truncate text-sm font-medium text-zinc-200 transition-colors group-hover:text-emerald-400">
                          linkedin.com/in/sanjay-c-347679331
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-emerald-400"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* GitHub */}
                <div className="pt-4">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/10 bg-zinc-900 text-emerald-400">
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-500">GitHub</p>
                        <p className="truncate text-sm font-medium text-zinc-200 transition-colors group-hover:text-emerald-400">
                          github.com/24cs183-dev
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-emerald-400"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Name <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((d) => ({ ...d, name: e.target.value }));
                      setErrors((err) => ({ ...err, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Email <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((d) => ({ ...d, email: e.target.value }));
                      setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Subject <span className="text-emerald-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData((d) => ({ ...d, subject: e.target.value }));
                    setErrors((err) => ({ ...err, subject: undefined }));
                  }}
                  placeholder="Internship opportunity, collaboration, or inquiry"
                  className="w-full rounded-lg border border-zinc-700/80 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
                {errors.subject && (
                  <p className="text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Message <span className="text-emerald-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((d) => ({ ...d, message: e.target.value }));
                    setErrors((err) => ({ ...err, message: undefined }));
                  }}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-lg border border-zinc-700/80 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
                {errors.message && (
                  <p className="text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Honest Submission Feedback */}
              {status.type === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Message submitted successfully. Thank you for reaching out!
                  </span>
                </div>
              )}

              {status.type === "unconfigured" && (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="font-semibold text-amber-200">
                        Email delivery service not configured
                      </p>
                      <p className="mt-1 text-amber-100/85">
                        Your inputs are valid, but no backend or email API is
                        connected yet (configure{" "}
                        <span className="font-mono text-amber-200">
                          PORTFOLIO_CONFIG.contactEndpoint
                        </span>{" "}
                        in{" "}
                        <span className="font-mono text-amber-200">
                          src/data/portfolio.ts
                        </span>{" "}
                        to enable direct web delivery).
                      </p>
                    </div>
                  </div>
                  <a
                    href={status.mailtoHref}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via Email App</span>
                  </a>
                </div>
              )}

              {status.type === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex items-center justify-end pt-1">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:bg-emerald-300 disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status.type === "submitting"
                      ? "Sending..."
                      : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
