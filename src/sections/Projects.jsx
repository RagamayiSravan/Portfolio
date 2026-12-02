import React, { useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { GitHubIcon, ProjectIllustration } from "../components/BrandIcons";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/80 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#081224]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Personal Projects"
          title="Selected Builds & Engineering Architecture"
          subtitle="Independent personal projects built with React.js, ASP.NET Core, Node.js, SQL Server, Supabase, and external APIs."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resumeData.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b172c]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white transition hover:bg-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/8] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
              <ProjectIllustration type={selectedProject.illustrationType} />
            </div>

            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700 dark:bg-sky-950/70 dark:text-sky-300">
                {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-extrabold text-[#0a1628] dark:text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.shortDescription}
              </p>

              {selectedProject.extendedExplanation && (
                <p className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                  {selectedProject.extendedExplanation}
                </p>
              )}

              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Implementation Details
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0a1628] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    View on GitHub
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <GitHubIcon className="h-4 w-4" />
                    GitHub Link Placeholder
                  </span>
                )}

                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo Link Placeholder
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
