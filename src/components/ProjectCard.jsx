import React from "react";
import { CheckCircle2, Eye, ExternalLink } from "lucide-react";
import { GitHubIcon, ProjectIllustration } from "./BrandIcons";

export default function ProjectCard({ project, onOpenDetails }) {
  const hasGithub = Boolean(project.githubUrl);
  const hasLive = Boolean(project.liveUrl);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-sky-500/40">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-100 dark:border-slate-800">
        <ProjectIllustration type={project.illustrationType} />
        <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-[#0a1628]/80 px-3 py-1 font-mono text-[11px] font-semibold text-sky-200 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-[#0a1628] dark:text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.shortDescription}
        </p>

        {project.extendedExplanation && (
          <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {project.extendedExplanation}
          </p>
        )}

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((line, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-sky-400" />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0f2957] to-[#1d4ed8] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 dark:from-blue-600 dark:to-sky-500 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              View Details
            </button>

            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:text-slate-200"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            ) : (
              <span
                title={project.linkNote}
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-medium text-slate-400 dark:border-slate-700 dark:text-slate-500"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub (Pending)
              </span>
            )}

            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:text-slate-200"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            ) : (
              <span
                title={project.linkNote}
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-medium text-slate-400 dark:border-slate-700 dark:text-slate-500"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo (Pending)
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
