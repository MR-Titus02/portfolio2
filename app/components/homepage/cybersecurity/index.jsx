import Link from "next/link";
import { SiTryhackme } from "react-icons/si";
import { FiShield, FiArrowUpRight, FiCheck } from "react-icons/fi";
import { cybersecurityData } from "@/utils/data/cybersecurity";

export default function CybersecuritySection() {
  return (
    <section id="cybersecurity" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            07 / Cybersecurity Profile
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Security-First Engineering &amp; Practical Labs
          </h2>
        </div>

        <Link
          href={cybersecurityData.tryHackMeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
        >
          <SiTryhackme className="h-4 w-4" />
          <span>TryHackMe Profile</span>
          <FiArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Overview & Focus Areas */}
        <div className="glass-panel rounded-xl p-6 lg:col-span-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <FiShield className="h-4 w-4" />
            <span>SECURITY LEARNING FOCUS</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            {cybersecurityData.intro}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {cybersecurityData.focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-2.5 text-sm text-slate-200"
              >
                <FiCheck className="h-4 w-4 flex-shrink-0 text-emerald-400" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Achievements */}
        <div className="grid grid-cols-1 gap-4 lg:col-span-7">
          {cybersecurityData.achievements.map((item) => (
            <div
              key={item.title}
              className="glass-panel flex flex-col justify-between gap-3 rounded-xl p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
              </div>
              <span className="self-start whitespace-nowrap rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300 sm:self-center">
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
