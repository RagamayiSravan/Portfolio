import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
} from "lucide-react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  companyWebsite: "", // honeypot
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const { personal } = resumeData;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error' | 'unconfigured', text: string }

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(form.subject.trim() || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get("content-type") || "";
      const payload = contentType.includes("application/json")
        ? await response.json()
        : null;

      if (response.ok && payload?.success) {
        setStatus({
          type: "success",
          text: payload.message || "Your message has been delivered.",
        });
        setForm(INITIAL_FORM);
      } else if (response.status === 503 || payload?.configured === false) {
        setStatus({
          type: "unconfigured",
          text:
            payload?.error ||
            "Direct server email delivery is not configured on this deployment yet. Please use the button below to send via your email client.",
        });
      } else {
        setStatus({
          type: "error",
          text:
            payload?.error ||
            "Unable to submit the form right now. Please use the Email button directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while contacting the mail endpoint. Please use the direct Email button below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Available for full-stack software engineering opportunities, technical discussions, and collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Cards & Action Buttons */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
              <h3 className="text-base font-bold text-[#0a1628] dark:text-white">
                Direct Contact Details
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={personal.emailHref}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-sky-500/40"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="font-semibold text-[#0a1628] dark:text-white">
                      {personal.email}
                    </p>
                  </div>
                </a>

                <a
                  href={personal.phoneHref}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-sky-500/40"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <p className="font-semibold text-[#0a1628] dark:text-white">
                      {personal.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="font-semibold text-[#0a1628] dark:text-white">
                      {personal.locationFull}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Button as="a" href={personal.emailHref} size="sm" className="w-full">
                  <Mail className="h-3.5 w-3.5" />
                  Email Me
                </Button>
                <Button
                  as="a"
                  href={personal.phoneHref}
                  variant="secondary"
                  size="sm"
                  className="w-full"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Me
                </Button>
                <Button
                  as="a"
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                  className="w-full"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[#0A66C2]" />
                  LinkedIn
                </Button>
                <Button
                  as="a"
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                  className="w-full"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </Button>
              </div>
            </div>

            {/* Resume Actions Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#0a1628] to-[#13294b] p-6 text-white shadow-sm dark:border-slate-800">
              <h3 className="text-base font-bold">Resume Downloads</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Download the original PDF resume or print a clean copy directly from your browser.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={personal.originalResumePath}
                  download={personal.originalResumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Original PDF
                </a>
                <a
                  href={personal.generatedResumePath}
                  download={personal.generatedResumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/20 px-3.5 py-2 text-xs font-semibold text-sky-100 transition hover:bg-sky-500/30"
                >
                  <Download className="h-3.5 w-3.5" />
                  Updated PDF (with Portfolio Link)
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Resume
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
            <h3 className="text-lg font-bold text-[#0a1628] dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Messages are validated and sent via the secure serverless mail endpoint.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Honeypot field */}
              <input
                type="text"
                name="companyWebsite"
                value={form.companyWebsite}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Recruiter / Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Full-Stack Developer Role / Interview Invitation"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share role details, interview schedule, or inquiry..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              {status && (
                <div
                  role="alert"
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-200"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <p>{status.text}</p>
                      {status.type !== "success" && (
                        <a
                          href={buildMailtoLink()}
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                        >
                          Open pre-filled message in your Email client
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
                <Send className="h-4 w-4" />
                {submitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
