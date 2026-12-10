import Link from "next/link";
import { FiArrowUpRight, FiShield, FiRefreshCw, FiDatabase, FiActivity } from "react-icons/fi";
import ArchitectureDiagram from "@/app/components/projects/architecture-diagram";

const infraHighlights = [
  {
    icon: FiRefreshCw,
    title: "Reusable CI/CD & GHCR",
    detail: "GitHub Actions builds non-root images to GHCR with digest-pinned releases and rollback verification.",
  },
  {
    icon: FiShield,
    title: "Service & Network Isolation",
    detail: "PostgreSQL and Redis remain strictly internal; Caddy handles HTTPS ingress across all nodes.",
  },
  {
    icon: FiDatabase,
    title: "Verified Daily Backups",
    detail: "Automated daily database backups with verified backup operation and dedicated app credentials.",
  },
  {
    icon: FiActivity,
    title: "Continuous Observability",
    detail: "Uptime Kuma health probes and monitoring hosted on Server 03 tracking cluster availability.",
  },
];

export default function InfrastructureSection() {
  return (
    <section id="infrastructure" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            06 / Infrastructure Engineering
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Nexora — Self-Hosted Multi-Server Platform
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            A production-minded three-server Debian 13 infrastructure engineered for containerization, service isolation, automated deployments, and operational reliability.
          </p>
        </div>

        <Link
          href="/projects/nexora"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
        >
          <span>Full Nexora Case Study</span>
          <FiArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <ArchitectureDiagram type="nexora" />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {infraHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-800/80 bg-[#0b1120]/70 p-4"
            >
              <Icon className="h-4 w-4 text-cyan-400" />
              <h3 className="mt-2.5 text-sm font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-400">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
