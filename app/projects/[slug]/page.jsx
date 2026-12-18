import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiGithub, FiExternalLink, FiCheckCircle } from "react-icons/fi";
import { projectsData } from "@/utils/data/projects-data";
import ArchitectureDiagram from "@/app/components/projects/architecture-diagram";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  const title = `${project.name} — ${project.subtitle}`;
  const url = `/projects/${project.slug}`;

  return {
    title,
    description: project.shortDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: `${title} | Titus Senthilkumaran`,
      description: project.shortDescription,
      images: [
        {
          url: "/profile.jpeg",
          width: 800,
          height: 800,
          alt: `${project.name} — ${project.subtitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Titus Senthilkumaran`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-10 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-emerald-400"
      >
        <FiArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Featured Projects</span>
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-slate-800/80 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
            PROJECT {project.featuredRank}
          </span>
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded border border-slate-800 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {cat}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-2 text-lg text-cyan-300">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
          {project.overview}
        </p>

        {/* Meta strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800/80 bg-[#0b1120]/80 p-4">
            <div className="font-mono text-[10px] uppercase text-slate-500">Role</div>
            <div className="mt-1 text-sm font-medium text-white">{project.role}</div>
          </div>
          <div className="rounded-lg border border-slate-800/80 bg-[#0b1120]/80 p-4">
            <div className="font-mono text-[10px] uppercase text-slate-500">Current Status</div>
            <div className="mt-1 text-sm font-medium text-emerald-300">{project.status}</div>
          </div>
          <div className="rounded-lg border border-slate-800/80 bg-[#0b1120]/80 p-4">
            <div className="font-mono text-[10px] uppercase text-slate-500">Links</div>
            <div className="mt-1 flex items-center gap-4 text-sm">
              {project.code ? (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-cyan-300 hover:underline"
                >
                  <FiGithub className="h-4 w-4" />
                  <span>Repository</span>
                </a>
              ) : (
                <span className="font-mono text-xs text-slate-500">Private / Internal Repo</span>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:underline"
                >
                  <FiExternalLink className="h-4 w-4" />
                  <span>Live App</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mt-10 space-y-12">
        {/* 1. Problem */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            01 / Problem Being Solved
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            {project.problem}
          </p>
        </section>

        {/* 2. Architecture & Diagram */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            02 / System Architecture
          </h2>
          <p className="mt-3 mb-5 max-w-3xl text-sm leading-7 text-slate-300">
            {project.architectureSummary}
          </p>
          <ArchitectureDiagram type={project.diagramType} />

          {/* Optional Server Table for Nexora */}
          {project.servers && (
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-xs text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Server</th>
                    <th className="px-4 py-3">Responsibility</th>
                    <th className="px-4 py-3">Main Technologies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 bg-[#0b1120]/60">
                  {project.servers.map((srv) => (
                    <tr key={srv.name}>
                      <td className="px-4 py-3 font-mono font-semibold text-emerald-300">
                        {srv.name}
                      </td>
                      <td className="px-4 py-3 text-slate-200">{srv.responsibility}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">
                        {srv.technologies.join(", ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* 3. Key Implementations */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            03 / Key Implementations
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {project.implementations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-slate-800/80 bg-[#0b1120]/70 p-3.5 text-sm text-slate-300"
              >
                <FiCheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Challenges & Solutions */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            04 / Challenges &amp; Solutions
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.challenges.map((c) => (
              <div
                key={c.challenge}
                className="rounded-xl border border-slate-800/80 bg-[#0b1120]/70 p-5"
              >
                <div className="font-mono text-[11px] text-amber-300">CHALLENGE</div>
                <p className="mt-1.5 text-sm font-medium text-white">{c.challenge}</p>
                <div className="mt-4 font-mono text-[11px] text-emerald-400">SOLUTION</div>
                <p className="mt-1.5 text-sm leading-6 text-slate-300">{c.solution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Technologies & Demonstrates */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800/80 bg-[#0b1120]/70 p-5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Technologies Used
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-[#0b1120]/70 p-5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              What This Project Demonstrates
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {project.demonstrates.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Status */}
        <section className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-5">
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Current Project Status
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-200">{project.statusDetail}</p>
        </section>
      </div>
    </article>
  );
}
