import React from "react";
import { ArrowDownRight, Download, Github, Linkedin } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import { ProfileFrame } from "./ProfileFrame";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle ambient background mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-500/[0.06] blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-animate space-y-2">
              <p className="text-sm font-medium tracking-wide text-emerald-400">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl text-silver-gradient">
                {PERSONAL_INFO.headlineName}
              </h1>
              <p className="pt-1 font-display text-lg font-medium text-zinc-300 sm:text-xl">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <p className="hero-animate max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              &ldquo;{PERSONAL_INFO.heroBio}&rdquo;
            </p>

            {/* Primary & Secondary Actions */}
            <div className="hero-animate flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:bg-emerald-300 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-200/20 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-100 transition-all duration-150 hover:border-emerald-400/50 hover:bg-zinc-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub — 24cs183-dev"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200/15 bg-zinc-900/70 text-zinc-300 transition-all duration-150 hover:border-emerald-400/50 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn — Sanjay C"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200/15 bg-zinc-900/70 text-zinc-300 transition-all duration-150 hover:border-emerald-400/50 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 3D-inspired Profile Portrait */}
          <div className="hero-animate lg:col-span-5">
            <ProfileFrame
              sizeClass="w-full max-w-[360px]"
              aspectClass="aspect-[4/5]"
              interactive3D={true}
              caption={`${PERSONAL_INFO.degreeShort} · ${PERSONAL_INFO.academicPeriod}`}
            />
          </div>
        </div>

        {/* Full-width academic facts strip below the split */}
        <div className="hero-animate mt-16 grid grid-cols-1 gap-4 border-t border-zinc-800/90 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500">Institution</p>
            <p className="text-sm font-medium text-zinc-200">
              {PERSONAL_INFO.college}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500">Degree &amp; Period</p>
            <p className="text-sm font-medium text-zinc-200 tabular-nums">
              {PERSONAL_INFO.degreeShort} · {PERSONAL_INFO.academicPeriod}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500">Academic Standing</p>
            <p className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
              CGPA {PERSONAL_INFO.cgpa}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500">Languages Known</p>
            <p className="text-sm font-medium text-zinc-200">
              {PERSONAL_INFO.languages.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
