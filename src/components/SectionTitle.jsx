import React from "react";

export default function SectionTitle({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-10 sm:mb-12 ${alignment}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:border-sky-500/30 dark:bg-sky-950/50 dark:text-sky-300">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-sky-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0a1628] sm:text-3xl lg:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      )}
    </div>
  );
}
