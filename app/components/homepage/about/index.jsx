import Image from "next/image";
import { personalData } from "@/utils/data/personal-data";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          01 / About
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Engineering across the full stack, AI, and infrastructure
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Bio & Background */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
            <p>{personalData.intro[1]}</p>
            <p>{personalData.intro[2]}</p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-[#0b1120]/80 p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Background Highlights
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {personalData.aboutBackground.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Profile Image Card */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-start">
          <div className="glass-panel w-full max-w-sm overflow-hidden rounded-xl p-3">
            <div className="relative aspect-[4/4] w-full overflow-hidden rounded-lg bg-slate-900">
              <Image
                src={personalData.profile}
                alt={personalData.name}
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1">
              <div>
                <p className="text-sm font-semibold text-white">
                  {personalData.name}
                </p>
                <p className="font-mono text-[11px] text-slate-400">
                  {personalData.title} · {personalData.location}
                </p>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Engineering Interests */}
      <div className="mt-12">
        <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-slate-400">
          Core Engineering Interests
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {personalData.engineeringInterests.map((interest) => (
            <div
              key={interest.title}
              className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0b1120]/70 p-4 transition-colors hover:border-cyan-500/40"
            >
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {interest.title}
                </h4>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {interest.description}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-800/80 pt-2.5 font-mono text-[10px] text-emerald-400/90">
                {interest.tag}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
