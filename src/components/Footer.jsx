import React from "react";
import { Download, FileText, Mail, Phone, Printer } from "lucide-react";
import { resumeData } from "../data/resumeData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export default function Footer() {
  const { personal, navigation } = resumeData;

  return (
    <footer className="no-print border-t border-slate-200 bg-[#0a1628] text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 font-display text-sm font-extrabold text-white">
                {personal.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">{personal.name}</p>
                <p className="font-mono text-xs text-sky-300">{personal.title}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {personal.heroSubtitle}
            </p>
            <p className="mt-2 text-xs text-slate-400">{personal.locationFull}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
              Resume & Connect
            </h3>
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                Portfolio PDF
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400 hover:text-white cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Resume
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-sky-400 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-sky-400 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={personal.emailHref}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-sky-400 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={personal.phoneHref}
                aria-label="Call"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-sky-400 hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p>Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
