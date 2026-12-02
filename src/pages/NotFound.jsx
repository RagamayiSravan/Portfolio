import React from "react";
import { ArrowLeft, Home as HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <main className="no-print flex min-h-[75vh] items-center justify-center px-4 py-20">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <p className="font-mono text-sm font-bold text-blue-600 dark:text-sky-400">
          404 — PAGE NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-extrabold text-[#0a1628] dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          The page you requested does not exist. Return to Pilli Ragamayi&apos;s live resume portfolio to explore experience, skills, and projects.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button as={Link} to="/" size="md">
            <HomeIcon className="h-4 w-4" />
            Back to Portfolio
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    </main>
  );
}
