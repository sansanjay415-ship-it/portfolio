import React, { useState } from "react";
import {
  Code2,
  Database,
  BrainCircuit,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolio";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />,
  "data-science": (
    <Database className="h-5 w-5 text-emerald-400" aria-hidden="true" />
  ),
  "machine-learning": (
    <BrainCircuit className="h-5 w-5 text-emerald-400" aria-hidden="true" />
  ),
  "data-visualization": (
    <BarChart3 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
  ),
  cybersecurity: (
    <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
  ),
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="reveal-section relative border-t border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-emerald-400">
              Technical Skills
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Core domains, libraries, and analytical tools
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-emerald-400 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category.id
                    ? "bg-emerald-400 text-zinc-950 font-semibold"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="skill-card glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/10 bg-zinc-900/90">
                      {CATEGORY_ICONS[category.id]}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-zinc-100">
                      {category.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {category.items.length} skills
                  </span>
                </div>

                {/* Skills with clean progress indicator tracks (no invented percentages) */}
                <ul className="mt-5 space-y-4">
                  {category.items.map((skill) => (
                    <li key={skill} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-zinc-200">
                          {skill}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/90"
                      >
                        <div className="skill-bar-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-500/80 via-emerald-400 to-zinc-300/80" />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
