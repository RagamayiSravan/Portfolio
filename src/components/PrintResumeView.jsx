import React from "react";
import { resumeData } from "../data/resumeData";

export default function PrintResumeView() {
  const { personal, about, skillCategories, experience, projects, education, certifications } =
    resumeData;

  return (
    <div className="print-only text-slate-900">
      <header className="border-b-2 border-slate-900 pb-3">
        <h1 className="text-2xl font-bold">{personal.name}</h1>
        <p className="text-sm font-semibold text-blue-800">{personal.title}</p>
        <p className="mt-1 text-xs text-slate-700">
          {personal.locationFull} | {personal.phone} | {personal.email}
        </p>
        <p className="text-xs text-slate-700">
          LinkedIn: {personal.linkedin} | GitHub: {personal.github}
        </p>
        {personal.portfolioUrl && (
          <p className="text-xs font-medium text-blue-800">
            Portfolio: {personal.portfolioUrl}
          </p>
        )}
      </header>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
          Professional Summary
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed">{about.summary}</p>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
          Work Experience
        </h2>
        <div className="mt-2 space-y-3">
          {experience.map((job) => (
            <div key={job.id}>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {job.company} — {job.role}
                </span>
                <span>
                  {job.duration} | {job.location}
                </span>
              </div>
              {job.focusArea && (
                <p className="text-[11px] font-semibold text-blue-800">{job.focusArea}</p>
              )}
              {job.companyApplications && job.companyApplications.length > 0 && (
                <div className="mt-1 space-y-1">
                  {job.companyApplications.map((app) => (
                    <p key={app.name} className="text-[11px] leading-snug">
                      <strong>{app.name}</strong> ({app.tagline}): {app.description}
                    </p>
                  ))}
                </div>
              )}
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-snug">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
          Technical Skills
        </h2>
        <div className="mt-1.5 space-y-1 text-[11px]">
          {skillCategories.map((cat) => (
            <p key={cat.id}>
              <strong>{cat.title}:</strong> {cat.skills.map((s) => s.name).join(", ")}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
          Personal Projects
        </h2>
        <div className="mt-2 space-y-2.5">
          {projects.map((project) => (
            <div key={project.id}>
              <p className="text-xs font-bold">
                {project.title}{" "}
                <span className="font-normal text-slate-600">
                  ({project.technologies.join(", ")})
                </span>
              </p>
              {project.extendedExplanation && (
                <p className="mt-0.5 text-[11px] leading-snug text-slate-700">
                  {project.extendedExplanation}
                </p>
              )}
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11px] leading-snug">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
          Education & Certifications
        </h2>
        {education.map((edu) => (
          <p key={edu.id} className="mt-1.5 text-[11px]">
            <strong>{edu.degree}</strong> — {edu.institution} ({edu.passedOut}) | CGPA: {edu.cgpa}
          </p>
        ))}
        {certifications.map((cert) => (
          <p key={cert.id} className="mt-1 text-[11px]">
            <strong>Certification:</strong> {cert.displayText}
          </p>
        ))}
      </section>
    </div>
  );
}
