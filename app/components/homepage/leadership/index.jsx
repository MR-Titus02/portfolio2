import { leadershipData } from "@/utils/data/leadership";
import { FiAward } from "react-icons/fi";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          09 / Leadership &amp; Extracurriculars
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Communication, Responsibility &amp; Teamwork
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Leadership experiences outside software engineering that strengthened my communication, coordination, and accountability.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {leadershipData.map((item) => (
          <div
            key={item.id}
            className="glass-panel flex flex-col justify-between rounded-xl p-6 transition-colors hover:border-emerald-500/35"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <FiAward className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{item.role}</h3>
                  <p className="font-mono text-[11px] text-slate-400">
                    {item.organization}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                {item.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-slate-800 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
