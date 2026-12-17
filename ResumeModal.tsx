import React, { useEffect } from "react";
import { Download, Printer, X } from "lucide-react";
import {
  INTERNSHIPS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "../data/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadTextResume = () => {
    const lines = [
      PERSONAL_INFO.headlineName,
      PERSONAL_INFO.title,
      `Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}`,
      `LinkedIn: ${PERSONAL_INFO.linkedin}`,
      `GitHub: ${PERSONAL_INFO.github}`,
      "",
      "SUMMARY",
      PERSONAL_INFO.aboutBio,
      "",
      "EDUCATION",
      `${PERSONAL_INFO.degreeFull}`,
      `${PERSONAL_INFO.college} (${PERSONAL_INFO.academicPeriod}) | CGPA: ${PERSONAL_INFO.cgpa}`,
      "",
      "TECHNICAL SKILLS",
      ...SKILL_CATEGORIES.map((c) => `- ${c.name}: ${c.items.join(", ")}`),
      "",
      "PROJECTS",
      ...PROJECTS.map(
        (p) =>
          `- ${p.title} (${p.technologies.join(", ")}): ${p.description}`
      ),
      "",
      "INTERNSHIP EXPERIENCE",
      ...INTERNSHIPS.map(
        (i) => `- ${i.position} at ${i.organization} (${i.duration})`
      ),
      "",
      "NCC EXPERIENCE",
      "NCC Navy Wing — Discipline, Leadership, Teamwork, Responsibility, Patriotism, Service mindset",
      "",
      "LANGUAGES",
      PERSONAL_INFO.languages.join(", "),
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Sanjay_C_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div className="print-only-resume flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-700/60 bg-[#0b0c0f] shadow-2xl">
        {/* Modal Header (hidden in print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-emerald-400">
              Resume Preview
            </p>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-zinc-100"
            >
              {PERSONAL_INFO.name} — Curriculum Vitae
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-300 whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save as PDF / Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-500 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download .TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Formatted Resume Document */}
        <div className="overflow-y-auto bg-white p-6 text-zinc-900 sm:p-10">
          <div className="border-b border-zinc-300 pb-4">
            <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
              {PERSONAL_INFO.headlineName}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-700">
              {PERSONAL_INFO.title}
            </p>
            <p className="mt-2 text-xs text-zinc-600">
              {PERSONAL_INFO.email} · {PERSONAL_INFO.phone} · LinkedIn:{" "}
              {PERSONAL_INFO.linkedin} · GitHub: {PERSONAL_INFO.github}
            </p>
          </div>

          <div className="mt-5 space-y-5 text-sm">
            <section>
              <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                Profile Summary
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                {PERSONAL_INFO.aboutBio}
              </p>
            </section>

            <section>
              <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                Education
              </h4>
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-zinc-900">
                    {PERSONAL_INFO.degreeFull}
                  </p>
                  <p className="text-zinc-700">{PERSONAL_INFO.college}</p>
                </div>
                <div className="text-right font-mono text-zinc-700 tabular-nums">
                  <p>{PERSONAL_INFO.academicPeriod}</p>
                  <p>CGPA: {PERSONAL_INFO.cgpa}</p>
                </div>
              </div>
            </section>

            <section>
              <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                Technical Skills
              </h4>
              <ul className="mt-2 space-y-1 text-xs text-zinc-700">
                {SKILL_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <span className="font-semibold text-zinc-900">
                      {cat.name}:
                    </span>{" "}
                    {cat.items.join(", ")}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                Projects
              </h4>
              <div className="mt-2 space-y-2.5">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="text-xs">
                    <p className="font-semibold text-zinc-900">
                      {proj.title}{" "}
                      <span className="font-normal text-zinc-600">
                        ({proj.technologies.join(", ")})
                      </span>
                    </p>
                    <p className="text-zinc-700">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                Internship Experience
              </h4>
              <div className="mt-2 space-y-1.5 text-xs">
                {INTERNSHIPS.map((intern) => (
                  <div
                    key={intern.id}
                    className="flex flex-wrap justify-between gap-2"
                  >
                    <p className="text-zinc-900">
                      <span className="font-semibold">{intern.position}</span> —{" "}
                      {intern.organization}
                    </p>
                    <p className="font-mono text-zinc-700 tabular-nums">
                      {intern.duration}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                  NCC Experience
                </h4>
                <p className="mt-2 text-xs text-zinc-700">
                  NCC Navy Wing — Discipline, Leadership, Teamwork,
                  Responsibility, Patriotism, Service mindset
                </p>
              </div>
              <div>
                <h4 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-800">
                  Languages
                </h4>
                <p className="mt-2 text-xs text-zinc-700">
                  {PERSONAL_INFO.languages.join(", ")}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
