import Link from "next/link";
import { FiArrowUpRight, FiGithub, FiExternalLink, FiLayers } from "react-icons/fi";
import { projectsData } from "@/utils/data/projects-data";
import SpotlightCard from "@/app/components/ui/spotlight-card";

const statusStyles = {
  operational: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
  deployed: "border-cyan-500/35 bg-cyan-500/10 text-cyan-300",
  "in-development": "border-amber-500/35 bg-amber-500/10 text-amber-300",
  archived: "border-slate-600/60 bg-slate-800/70 text-slate-300",
};

export default function Projects() {
  const flagship = projectsData.find((p) => p.flagship);
  const otherProjects = projectsData.filter((p) => !p.flagship);

  return (
    <section id="projects" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            03 / Featured Projects
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Systems, AI Platforms &amp; Infrastructure
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Selected engineering work spanning self-hosted multi-server infrastructure, AI workflow automation, and full-stack applications. Click any project for its full architecture case study.
          </p>
        </div>
      </div>

      {/* Flagship Spotlight: Nexora */}
      {flagship && (
        <SpotlightCard
          tilt={false}
          spotlightColor="rgba(16, 185, 129, 0.16)"
          className="mb-8 rounded-2xl border-emerald-500/25 hover:border-emerald-500/50"
        >
          <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  FLAGSHIP · PROJECT {flagship.featuredRank}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                    statusStyles[flagship.statusType]
                  }`}
                >
                  {flagship.status}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {flagship.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-300">
                  {flagship.subtitle}
                </p>
              </div>

              <p className="text-sm leading-7 text-slate-300">
                {flagship.shortDescription}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {flagship.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${flagship.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  <FiLayers className="h-3.5 w-3.5" />
                  <span>Read Architecture Case Study</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Compact 3-Server Topology Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-800/90 bg-[#060a14]/90 p-4 font-mono text-xs">
                <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[11px] text-slate-400">
                    nexora // 3-node debian 13 topology
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <div className="space-y-2.5">
                  {flagship.servers.map((srv) => (
                    <div
                      key={srv.name}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-300">
                          {srv.name}
                        </span>
                        <span className="text-[10px] text-cyan-300">
                          {srv.responsibility}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {srv.technologies.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      )}

      {/* Other Featured Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {otherProjects.map((project) => (
          <SpotlightCard
            key={project.id}
            spotlightColor="rgba(34, 211, 238, 0.16)"
            className="group p-6"
          >
            <article className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-slate-500">
                  PROJECT {project.featuredRank}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                    statusStyles[project.statusType]
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                {project.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-cyan-300/90">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {project.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
              >
                <span>Case Study</span>
                <FiArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center gap-3">
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub repository`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    <FiGithub className="h-4 w-4" />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} live demo`}
                    className="text-slate-400 transition-colors hover:text-cyan-400"
                  >
                    <FiExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
            </article>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
