import React, { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { resumeData } from "../data/resumeData";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, onToggleTheme, isHomePage = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = resumeData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage]);

  const navHref = (id) => (isHomePage ? `#${id}` : `/#${id}`);

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/90 shadow-xs backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060d1b]/90"
          : "bg-transparent backdrop-blur-[2px]"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href={navHref("home")}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0a1628] to-blue-700 font-display text-sm font-extrabold text-white shadow-sm dark:from-blue-600 dark:to-sky-500">
            {resumeData.personal.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold text-[#0a1628] dark:text-white">
              {resumeData.personal.name}
            </span>
            <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {resumeData.personal.title}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {resumeData.navigation.map((item) => {
            const isActive = isHomePage && activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={navHref(item.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700 dark:bg-sky-950/60 dark:text-sky-300"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0a1628] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <Button
            as="a"
            href={resumeData.personal.originalResumePath}
            download={resumeData.personal.originalResumeFileName}
            size="sm"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden dark:border-slate-800 dark:bg-[#0a1628]"
        >
          <ul className="space-y-1">
            {resumeData.navigation.map((item) => {
              const isActive = isHomePage && activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={navHref(item.id)}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-700 dark:bg-sky-950/60 dark:text-sky-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
            <Button
              as="a"
              href={resumeData.personal.originalResumePath}
              download={resumeData.personal.originalResumeFileName}
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              <Download className="h-4 w-4" />
              Download Resume (PDF)
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
