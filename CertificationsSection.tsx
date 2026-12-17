import React, { useEffect, useState } from "react";
import { Award, Edit3, ExternalLink, Plus, RotateCcw, X } from "lucide-react";
import { CertificateItem, INITIAL_CERTIFICATES } from "../data/portfolio";

const STORAGE_KEY = "sanjay_certificates_v1";

export const CertificationsSection: React.FC = () => {
  const [certificates, setCertificates] =
    useState<CertificateItem[]>(INITIAL_CERTIFICATES);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formState, setFormState] = useState({
    title: "",
    organization: "",
    completionDate: "",
    certificateUrl: "",
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCertificates(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persistCertificates = (next: CertificateItem[]) => {
    setCertificates(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const openModal = (cert: CertificateItem, editMode: boolean) => {
    setActiveCert(cert);
    setIsEditing(editMode);
    setFormState({
      title: cert.isPlaceholder ? "" : cert.title,
      organization: cert.isPlaceholder ? "" : cert.organization,
      completionDate: cert.isPlaceholder ? "" : cert.completionDate,
      certificateUrl: cert.certificateUrl || "",
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCert) return;

    const updated = certificates.map((item) =>
      item.id === activeCert.id
        ? {
            ...item,
            title: formState.title.trim() || "Certificate Title (Editable Placeholder)",
            organization: formState.organization.trim() || "Issuing Organization",
            completionDate: formState.completionDate.trim() || "Completion Date",
            certificateUrl: formState.certificateUrl.trim(),
            isPlaceholder:
              !formState.title.trim() && !formState.organization.trim(),
          }
        : item
    );

    persistCertificates(updated);
    setActiveCert(null);
    setIsEditing(false);
  };

  const handleAddSlot = () => {
    const newSlot: CertificateItem = {
      id: `cert-slot-${Date.now()}`,
      title: "Certificate Title (Editable Placeholder)",
      organization: "Issuing Organization",
      completionDate: "Completion Date",
      certificateUrl: "",
      isPlaceholder: true,
    };
    const next = [...certificates, newSlot];
    persistCertificates(next);
    openModal(newSlot, true);
  };

  const handleResetAll = () => {
    persistCertificates(INITIAL_CERTIFICATES);
  };

  return (
    <section
      id="certifications"
      className="reveal-section relative border-t border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-emerald-400">
              Certifications
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Editable credential cards
            </h2>
            <p className="text-sm text-zinc-400">
              Ready to populate with verified certificates as you complete them.
              Click any card to enter or update credential details.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleAddSlot}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20 whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Certificate</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              title="Reset certificate placeholders"
              aria-label="Reset certificate placeholders"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <article
              key={cert.id}
              className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/10 bg-zinc-900 text-emerald-400">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    Slot 0{index + 1}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3
                    className={`font-display text-lg font-semibold ${
                      cert.isPlaceholder ? "text-zinc-300" : "text-zinc-100"
                    }`}
                  >
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span>{cert.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {cert.completionDate}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 border-t border-zinc-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => openModal(cert, false)}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/80 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 whitespace-nowrap cursor-pointer"
                >
                  <span>View Certificate</span>
                </button>

                <button
                  type="button"
                  onClick={() => openModal(cert, true)}
                  aria-label={`Edit ${cert.title}`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* View / Edit Certificate Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="glass-surface w-full max-w-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <p className="text-xs font-medium text-emerald-400">
                  {isEditing ? "Edit Certificate Details" : "Certificate Details"}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg font-semibold text-zinc-100"
                >
                  {activeCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="cert-title"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Certificate Title
                  </label>
                  <input
                    id="cert-title"
                    type="text"
                    value={formState.title}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, title: e.target.value }))
                    }
                    placeholder="Enter your actual certificate title"
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="cert-org"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Issuing Organization
                    </label>
                    <input
                      id="cert-org"
                      type="text"
                      value={formState.organization}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          organization: e.target.value,
                        }))
                      }
                      placeholder="Organization name"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="cert-date"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Completion Date
                    </label>
                    <input
                      id="cert-date"
                      type="text"
                      value={formState.completionDate}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          completionDate: e.target.value,
                        }))
                      }
                      placeholder="e.g., March 2025"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="cert-url"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Certificate Verification URL (Optional)
                  </label>
                  <input
                    id="cert-url"
                    type="url"
                    value={formState.certificateUrl}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        certificateUrl: e.target.value,
                      }))
                    }
                    placeholder="https://..."
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="min-h-[40px] rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-lg bg-emerald-400 px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-300 cursor-pointer"
                  >
                    Save Certificate
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-5 space-y-5">
                <dl className="divide-y divide-zinc-800 text-sm">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-zinc-500">Issuing Organization</dt>
                    <dd className="font-medium text-zinc-200">
                      {activeCert.organization}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-zinc-500">Completion Date</dt>
                    <dd className="font-mono text-zinc-200 tabular-nums">
                      {activeCert.completionDate}
                    </dd>
                  </div>
                </dl>

                {activeCert.certificateUrl ? (
                  <a
                    href={activeCert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-300"
                  >
                    <span>Open Verification Link</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 text-xs leading-relaxed text-zinc-400">
                    This slot is an editable placeholder. Click{" "}
                    <span className="font-semibold text-zinc-200">
                      Edit Details
                    </span>{" "}
                    below to enter your actual certificate title, organization,
                    completion date, and verification link.
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="min-h-[40px] rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    className="min-h-[40px] rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
