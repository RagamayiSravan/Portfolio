import React from "react";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";

export default function ExperienceTimeline({ items }) {
  return (
    <div className="relative space-y-8 pl-6 sm:pl-10 before:absolute before:top-2 before:bottom-2 before:left-2 sm:before:left-4 before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-sky-400 before:to-slate-200 dark:before:to-slate-800">
      {items.map((job) => (
        <article
          key={job.id}
          className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:border-blue-300 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40"
        >
          {/* Timeline node */}
          <span
            aria-hidden="true"
            className={`absolute -left-[25px] sm:-left-[33px] top-8 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-slate-50 dark:ring-[#060d1b] ${
              job.isCurrent
                ? "bg-blue-600 dark:bg-sky-400"
                : "bg-slate-400 dark:bg-slate-600"
            }`}
          />

          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl font-bold text-[#0a1628] dark:text-white">
                  {job.company}
                </h3>
                {job.isCurrent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Current Role
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex items-center gap-2 text-base font-semibold text-blue-700 dark:text-sky-300">
                <Briefcase className="h-4 w-4 shrink-0" />
                <span>{job.role}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 sm:items-end dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono dark:bg-slate-800">
                <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                {job.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5" />
                {job.location}
              </span>
            </div>
          </div>

          {job.focusArea && (
            <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {job.focusArea}
            </p>
          )}

          {job.companyApplications && job.companyApplications.length > 0 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {job.companyApplications.map((app) => (
                <div
                  key={app.name}
                  className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 dark:border-sky-500/20 dark:bg-sky-950/30"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-[#0a1628] dark:text-white">
                      {app.name}
                    </h4>
                    <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 ring-1 ring-blue-200/80 dark:bg-slate-900 dark:text-sky-300 dark:ring-sky-500/30">
                      Company App
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-sky-300">
                    {app.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {app.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          <ul className="mt-4 space-y-2.5">
            {job.responsibilities.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {job.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-blue-100 bg-blue-50/70 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-800 dark:border-sky-500/20 dark:bg-sky-950/40 dark:text-sky-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
