import React from "react";
import { PERSONAL_INFO } from "../data/portfolio";
import { ProfileFrame } from "./ProfileFrame";

export const AboutSection: React.FC = () => {
  const details = [
    {
      label: "College",
      value: PERSONAL_INFO.college,
    },
    {
      label: "Degree & Period",
      value: `${PERSONAL_INFO.degreeShort} · ${PERSONAL_INFO.academicPeriod}`,
    },
    {
      label: "CGPA",
      value: PERSONAL_INFO.cgpa,
      isMono: true,
    },
    {
      label: "NCC Experience",
      value: "NCC Navy Wing",
    },
    {
      label: "Languages Known",
      value: PERSONAL_INFO.languages.join(", "),
    },
  ];

  return (
    <section
      id="about"
      className="reveal-section relative border-t border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-400">
            About Me
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Engineering foundations in data, code, and security
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Professional Profile Photo */}
          <div className="lg:col-span-5 flex items-center">
            <ProfileFrame
              sizeClass="w-full max-w-[360px]"
              aspectClass="aspect-[4/5]"
              interactive3D={true}
              caption={`${PERSONAL_INFO.name} · ${PERSONAL_INFO.college}`}
            />
          </div>

          {/* Right: Bio + Structured Academic & Personal Profile */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-surface rounded-2xl p-6 sm:p-10">
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PERSONAL_INFO.aboutBio}
              </p>

              <div className="border-t border-zinc-800/90 pt-6">
                <dl className="divide-y divide-zinc-800/80">
                  {details.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-zinc-500 sm:text-sm">
                        {item.label}
                      </dt>
                      <dd
                        className={`text-sm font-medium text-zinc-100 sm:col-span-2 ${
                          item.isMono ? "font-mono tabular-nums text-emerald-400" : ""
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
