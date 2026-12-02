import React from "react";
import { ArrowDownRight, Download, FolderKanban, Mail, MapPin } from "lucide-react";
import { resumeData } from "../data/resumeData";
import Button from "../components/Button";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";

export default function Hero() {
  const { personal } = resumeData;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-slate-100/60 pt-12 pb-20 sm:pt-20 sm:pb-28 dark:border-slate-800/80 dark:from-[#060d1b] dark:via-[#091429] dark:to-[#0c1a34]"
    >
      {/* Subtle animated architectural grid & glows */}
      <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-sky-500/15"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-blue-600/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-blue-50/90 px-3.5 py-1.5 text-xs font-semibold text-blue-800 dark:border-sky-500/30 dark:bg-sky-950/60 dark:text-sky-300">
              <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
              <span>{personal.locationShort}</span>
            </div>

            <p className="mt-6 font-mono text-sm font-semibold tracking-wide text-blue-700 dark:text-sky-400">
              {personal.greeting}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#0a1628] sm:text-5xl lg:text-6xl dark:text-white">
              {personal.name}
            </h1>
            <p className="mt-3 bg-gradient-to-r from-[#0f2957] via-blue-700 to-sky-600 bg-clip-text font-display text-xl font-bold text-transparent sm:text-2xl dark:from-sky-300 dark:via-blue-300 dark:to-sky-400">
              {personal.title}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {personal.heroSubtitle}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                as="a"
                href={personal.originalResumePath}
                download={personal.originalResumeFileName}
                size="lg"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
              <Button as="a" href="#projects" variant="secondary" size="lg">
                <FolderKanban className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                View My Projects
              </Button>
              <Button as="a" href="#contact" variant="ghost" size="lg">
                <Mail className="h-4 w-4" />
                Contact Me
                <ArrowDownRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Profiles
              </span>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                LinkedIn
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Profile Card (Replaceable via src/assets/profile/) */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-[#0b172c] dark:shadow-black/40">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#0a1628] via-[#13294b] to-[#1d4ed8] aspect-[4/4] flex flex-col items-center justify-center p-6 text-center dark:border-slate-700">
                {personal.profileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={`${personal.name} — ${personal.title}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-sky-300/30 bg-white/10 font-display text-3xl font-extrabold tracking-tight text-white shadow-inner backdrop-blur-sm">
                      {personal.initials}
                    </div>
                    <p className="mt-4 font-display text-lg font-bold text-white">
                      {personal.name}
                    </p>
                    <p className="mt-1 font-mono text-xs text-sky-200">
                      {personal.title}
                    </p>
                    <p className="mt-3 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-slate-200">
                      Profile photo slot • src/assets/profile/
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Core Stack
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#0a1628] dark:text-white">
                    React.js & .NET Core
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Database
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#0a1628] dark:text-white">
                    SQL Server & Supabase
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
