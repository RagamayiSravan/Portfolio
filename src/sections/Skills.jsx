import React from "react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#081224]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Technical Skills"
          title="Languages, Frameworks, Tools & Cloud Platforms"
          subtitle="Organized directly from my verified resume skills and hands-on production technologies."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resumeData.skillCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
