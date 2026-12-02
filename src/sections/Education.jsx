import React from "react";
import { Award, Calendar, GraduationCap } from "lucide-react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Education"
          title="Academic Background"
          subtitle="Undergraduate engineering qualification."
        />

        <div className="grid gap-6">
          {resumeData.education.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:border-blue-300 hover:shadow-md sm:flex-row sm:items-center sm:p-8 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a1628] to-blue-700 text-white shadow-sm dark:from-blue-600 dark:to-sky-500">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0a1628] sm:text-xl dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-blue-700 dark:text-sky-300">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Calendar className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  Passed Out: {edu.passedOut}
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 font-mono text-xs font-bold text-blue-800 dark:border-sky-500/30 dark:bg-sky-950/60 dark:text-sky-300">
                  <Award className="h-4 w-4" />
                  CGPA: {edu.cgpa}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
