import React from "react";
import { Anchor, Compass } from "lucide-react";
import { NCC_VALUES } from "../data/portfolio";

export const NccSection: React.FC = () => {
  return (
    <section
      id="ncc"
      className="reveal-section relative overflow-hidden border-t border-zinc-800/80 py-20 sm:py-28"
    >
      {/* Subtle Naval-Inspired Steel Blue & Silver Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute right-0 top-1/2 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-sky-900/20 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#07111e]/95 via-[#0a1018]/95 to-[#06080c]/95 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Naval Emblem & Overview */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-950/60 text-sky-300">
                  <Anchor className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-sky-300">
                    National Cadet Corps
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                    NCC Navy Wing
                  </h2>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                Serving as a cadet in the{" "}
                <span className="font-semibold text-sky-200">
                  NCC Navy Wing
                </span>{" "}
                has shaped my character alongside my engineering studies—instilling
                composure, collective accountability, and principled conduct in
                both academic and team environments.
              </p>

              {/* Minimal Custom Naval Compass SVG Graphic */}
              <div className="flex items-center gap-4 border-t border-sky-400/15 pt-5 text-xs text-zinc-400">
                <Compass className="h-5 w-5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>
                  Naval discipline applied to engineering teamwork and leadership.
                </span>
              </div>
            </div>

            {/* Six Core Values Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {NCC_VALUES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-sky-400/15 bg-zinc-950/65 p-5 transition-colors duration-150 hover:border-sky-300/40"
                >
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
