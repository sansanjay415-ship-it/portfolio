import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Edit3,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS, ProjectItem } from "../data/portfolio";

const STORAGE_KEY = "sanjay_project_repos_v1";

export const ProjectsSection: React.FC = () => {
  const [customRepos, setCustomRepos] = useState<Record<string, string>>({});
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );
  const [repoInput, setRepoInput] = useState("");
  const [repoError, setRepoError] = useState("");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCustomRepos(JSON.parse(saved));
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const getRepoUrl = (project: ProjectItem) => {
    const custom = customRepos[project.id];
    if (custom !== undefined) return custom.trim();
    return project.repoUrl.trim();
  };

  const openRepoEditor = (project: ProjectItem) => {
    setEditingProject(project);
    setRepoInput(getRepoUrl(project));
    setRepoError("");
  };

  const handleSaveRepo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const trimmed = repoInput.trim();
    if (trimmed && !/^https?:\/\/.+/i.test(trimmed)) {
      setRepoError("Enter a valid URL starting with https:// or http://");
      return;
    }

    const updated = { ...customRepos, [editingProject.id]: trimmed };
    setCustomRepos(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
    setEditingProject(null);
  };

  return (
    <section
      id="projects"
      className="reveal-section relative border-t border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-emerald-400">
              Selected Projects
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Applied machine learning and cybersecurity work
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-emerald-400 whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Project Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const repoUrl = getRepoUrl(project);
            const hasRepo = Boolean(repoUrl);
            const isImageFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className="project-card group glass-surface glass-surface-hover flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Project Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
                  {!isImageFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950/30 p-6 text-center">
                      <Code2 className="h-8 w-8 text-emerald-400/80" />
                      <span className="font-display text-sm font-semibold text-zinc-200">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-emerald-400">
                      {project.domain}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-zinc-100">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-5 border-t border-zinc-800/80 pt-5">
                    {/* Clean unboxed technology list */}
                    <p className="font-mono text-xs text-zinc-300">
                      {project.technologies.join(" · ")}
                    </p>

                    {/* GitHub Action & Editable Repository URL */}
                    <div className="flex items-center justify-between gap-2">
                      {hasRepo ? (
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 whitespace-nowrap"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>Open Repository</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openRepoEditor(project)}
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/90 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 whitespace-nowrap cursor-pointer"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>Add GitHub Repo URL</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => openRepoEditor(project)}
                        aria-label={`Edit GitHub repository URL for ${project.title}`}
                        title="Edit Repository URL"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Editable Repository URL Modal */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="repo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="glass-surface w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <p className="text-xs font-medium text-emerald-400">
                  Repository Configuration
                </p>
                <h3
                  id="repo-modal-title"
                  className="font-display text-lg font-semibold text-zinc-100"
                >
                  {editingProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRepo} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="project-repo-url"
                  className="block text-xs font-medium text-zinc-300"
                >
                  GitHub Repository URL
                </label>
                <input
                  id="project-repo-url"
                  type="url"
                  value={repoInput}
                  onChange={(e) => {
                    setRepoInput(e.target.value);
                    setRepoError("");
                  }}
                  placeholder={`https://github.com/24cs183-dev/${editingProject.id}`}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
                {repoError && (
                  <p className="text-xs text-rose-400">{repoError}</p>
                )}
                <p className="text-xs text-zinc-500">
                  Saved locally in your browser. To make it permanent across
                  devices, update{" "}
                  <span className="font-mono text-zinc-300">repoUrl</span> in{" "}
                  <span className="font-mono text-zinc-300">
                    src/data/portfolio.ts
                  </span>
                  .
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="min-h-[40px] rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-lg bg-emerald-400 px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-300 cursor-pointer"
                >
                  Save URL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
