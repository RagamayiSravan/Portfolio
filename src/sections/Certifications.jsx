import React from "react";
import { BadgeCheck } from "lucide-react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-y border-slate-200/80 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#081224]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Certifications"
          title="Verified Training & Certifications"
          subtitle="Credentials documented directly from my resume."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {resumeData.certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-sky-100 text-blue-700 ring-1 ring-blue-200 dark:from-blue-950 dark:to-sky-950 dark:text-sky-300 dark:ring-sky-500/30">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0a1628] sm:text-lg dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-blue-700 dark:text-sky-300">
                  {cert.issuer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
