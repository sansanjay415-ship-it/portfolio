import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { INTERNSHIPS, PERSONAL_INFO } from "../data/portfolio";

export const ExperienceEducationSection: React.FC = () => {
  return (
    <div className="border-t border-zinc-800/80">
      {/* Internship Experience Section */}
      <section id="experience" className="reveal-section py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-emerald-400">
              Internship Experience
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Industry training in data science and cybersecurity
            </h2>
          </div>

          <div className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-zinc-800 sm:before:left-[23px]">
            {INTERNSHIPS.map((internship, index) => (
              <div
                key={internship.id}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-zinc-950 text-emerald-400 sm:h-12 sm:w-12"
                >
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <article className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}. Internship
                      </p>
                      <h3 className="font-display text-xl font-semibold text-zinc-100">
                        {internship.position}
                      </h3>
                      <p className="text-sm font-medium text-emerald-400">
                        {internship.organization}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs text-zinc-500">Duration</p>
                      <p className="font-mono text-sm font-medium text-zinc-200 tabular-nums">
                        {internship.duration}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="reveal-section border-t border-zinc-800/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-emerald-400">
              Education
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Academic background
            </h2>
          </div>

          <div className="relative pl-12 sm:pl-16 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-zinc-800 sm:before:left-[23px]">
            <div
              aria-hidden="true"
              className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300/30 bg-zinc-950 text-zinc-200 sm:h-12 sm:w-12"
            >
              <GraduationCap className="h-5 w-5" />
            </div>

            <article className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2">
                  <p className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
                    {PERSONAL_INFO.academicPeriod}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-zinc-100 sm:text-2xl">
                    {PERSONAL_INFO.degreeFull}
                  </h3>
                  <p className="text-base text-zinc-300">
                    {PERSONAL_INFO.college}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-8 border-t border-zinc-800 pt-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                  <div>
                    <p className="text-xs text-zinc-500">Duration</p>
                    <p className="font-mono text-base font-semibold text-zinc-100 tabular-nums">
                      {PERSONAL_INFO.academicPeriod}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">CGPA</p>
                    <p className="font-mono text-base font-semibold text-emerald-400 tabular-nums">
                      {PERSONAL_INFO.cgpa}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
