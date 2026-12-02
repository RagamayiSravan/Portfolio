import React from "react";
import { resumeData } from "../data/resumeData";
import SectionTitle from "../components/SectionTitle";
import ExperienceTimeline from "../components/ExperienceTimeline";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Professional Experience"
          title="Career Timeline & Key Contributions"
          subtitle="Full-stack engineering across enterprise workflow automation, SAP barcode integration, Syncfusion UI, React.js, and ASP.NET Core."
        />

        <ExperienceTimeline items={resumeData.experience} />
      </div>
    </section>
  );
}
