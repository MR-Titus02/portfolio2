import { experiences } from "@/utils/data/experience";
import { FiBriefcase, FiMapPin, FiCalendar } from "react-icons/fi";

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          02 / Experience
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Professional Experience
        </h2>
      </div>

      <div className="relative space-y-8 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800 md:before:left-[19px]">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative pl-10 md:pl-14">
            {/* Timeline Node */}
            <span
              className={`absolute left-2 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 md:left-3 ${
                exp.current
                  ? "border-emerald-400 bg-emerald-500/20"
                  : "border-cyan-400/70 bg-[#060a14]"
              }`}
            >
              {exp.current && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              )}
            </span>

            <div className="glass-panel rounded-xl p-6 transition-colors hover:border-slate-700">
              {/* Company Header */}
              <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="h-3.5 w-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiBriefcase className="h-3.5 w-3.5 text-slate-500" />
                      {exp.employmentType}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                  <FiCalendar className="h-3.5 w-3.5" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Roles Progression (shows Teceze as one continuous employment with progression) */}
              <div className="mt-4 space-y-2.5">
                {exp.progressionNote && (
                  <p className="font-mono text-xs text-emerald-400">
                    ↑ {exp.progressionNote}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {exp.roles.map((role) => (
                    <div
                      key={`${exp.company}-${role.title}`}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100">
                          {role.title}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {role.type}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {role.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-slate-300 md:grid-cols-2">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-6">
                    <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
