import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiTryhackme } from "react-icons/si";
import { FiArrowRight, FiDownload, FiMail, FiTerminal } from "react-icons/fi";
import { personalData } from "@/utils/data/personal-data";
import SpotlightCard from "@/app/components/ui/spotlight-card";
import Reveal from "@/app/components/ui/reveal";
import RoleTypewriter from "@/app/components/ui/role-typewriter";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center py-12 sm:py-16 lg:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Identity & Value Proposition */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
            <span className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400 animate-pulse" />
            <span>{personalData.title} · {personalData.location}</span>
          </div>

          <h1 className="text-gradient-animated text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {personalData.name}
          </h1>

          <div className="mt-3 flex min-h-[24px] items-center gap-2 font-mono text-xs sm:text-sm">
            <span className="text-cyan-400">&gt;</span>
            <RoleTypewriter items={personalData.specializations} />
          </div>

          <p className="mt-4 text-lg font-medium text-cyan-300/90 sm:text-xl leading-relaxed">
            {personalData.headline}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            {personalData.intro[0]}
          </p>

          {/* Specialization Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {personalData.specializations.map((spec) => (
              <span
                key={spec}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {spec}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-emerald-400"
            >
              <span>Explore Projects</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-cyan-500/50 hover:text-white"
            >
              <FiMail className="h-4 w-4 text-cyan-400" />
              <span>Contact Me</span>
            </Link>

            <a
              href={personalData.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-2.5 font-mono text-xs font-medium text-slate-300 transition-all hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-4 text-slate-400">
            <Link
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-white"
            >
              <FaGithub className="h-4 w-4" />
              <span>GitHub</span>
            </Link>
            <span className="text-slate-700">/</span>
            <Link
              href={personalData.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-cyan-400"
            >
              <FaLinkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </Link>
            <span className="text-slate-700">/</span>
            <Link
              href={personalData.tryHackMe}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-emerald-400"
            >
              <SiTryhackme className="h-4 w-4" />
              <span>TryHackMe</span>
            </Link>
          </div>
        </div>

        {/* Right: Engineering System Overview Card with 3D Tilt & Float */}
        <Reveal delay={150} className="lg:col-span-5">
          <div className="animate-float">
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.16)"
              className="shadow-2xl shadow-cyan-950/40"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/80 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <FiTerminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span>engineer.profile.json</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 font-mono text-xs leading-6 sm:p-6">
                <div className="space-y-2.5 text-slate-300">
                  <div>
                    <span className="text-slate-500">role:</span>{" "}
                    <span className="text-emerald-300">&quot;Full Stack Software Engineer&quot;</span>
                  </div>
                  <div>
                    <span className="text-slate-500">current:</span>{" "}
                    <span className="text-cyan-300">&quot;Jen Info Tech&quot;</span>
                  </div>
                  <div>
                    <span className="text-slate-500">previous:</span>{" "}
                    <span className="text-slate-200">&quot;Teceze (Intern → Full-Time)&quot;</span>
                  </div>
                  <div>
                    <span className="text-slate-500">flagship_infra:</span>{" "}
                    <span className="text-amber-300">&quot;Nexora (3-Node Debian 13 Cluster)&quot;</span>
                  </div>
                  <div>
                    <span className="text-slate-500">ai_focus:</span>{" "}
                    <span className="text-slate-200">
                      [&quot;LLM Routing&quot;, &quot;n8n Queue Mode&quot;, &quot;AI Agents&quot;]
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">security:</span>{" "}
                    <span className="text-emerald-400">&quot;TryHackMe Top 1% · Google Cybersec&quot;</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4 text-center">
                  <div className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-2.5 transition-colors hover:border-emerald-500/40">
                    <div className="text-base font-bold text-white">3-Node</div>
                    <div className="mt-0.5 text-[10px] text-slate-400">Self-Hosted Infra</div>
                  </div>
                  <div className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-2.5 transition-colors hover:border-cyan-500/40">
                    <div className="text-base font-bold text-cyan-300">AI + n8n</div>
                    <div className="mt-0.5 text-[10px] text-slate-400">Automation Stack</div>
                  </div>
                  <div className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-2.5 transition-colors hover:border-emerald-500/40">
                    <div className="text-base font-bold text-emerald-400">Top 1%</div>
                    <div className="mt-0.5 text-[10px] text-slate-400">TryHackMe</div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
