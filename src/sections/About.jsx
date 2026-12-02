import React from "react";
import {
  Building2,
  Code2,
  Database,
  Gauge,
  KeyRound,
  Layers,
  Plug,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";

const ICONS = {
  Layers,
  Code2,
  Server,
  Plug,
  Database,
  KeyRound,
  ShieldCheck,
  Gauge,
  Building2,
  Workflow,
};

export default function About() {
  const { about } = resumeData;

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="About Me"
          title="Engineering Reliable, High-Performance Web Applications"
          subtitle="Grounded in hands-on full-stack experience across React.js, .NET / .NET Core, SQL Server, and enterprise integrations."
        />

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Professional Summary
          </h3>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
            {about.summary}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {about.highlights.map((item) => {
            const Icon = ICONS[item.icon] || Layers;
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-500/30">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#0a1628] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
