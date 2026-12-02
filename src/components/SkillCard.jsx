import React from "react";
import { Cloud, Code2, Info, Puzzle, Server, Wrench } from "lucide-react";

const CATEGORY_ICONS = {
  Code2,
  Server,
  Wrench,
  Cloud,
  Puzzle,
};

export default function SkillCard({ category }) {
  const Icon = CATEGORY_ICONS[category.icon] || Code2;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40">
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-sky-100 text-blue-700 ring-1 ring-blue-200/70 dark:from-blue-950 dark:to-sky-950 dark:text-sky-300 dark:ring-sky-500/30">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[#0a1628] dark:text-white">
            {category.title}
          </h3>
          {category.subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {category.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            title={skill.note || skill.name}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors group-hover:border-blue-200/80 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:group-hover:border-sky-500/30"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-sky-400" />
            {skill.name}
            {skill.note && (
              <Info
                className="h-3 w-3 text-amber-600 dark:text-amber-400"
                aria-label={skill.note}
              />
            )}
          </span>
        ))}
      </div>
    </article>
  );
}
