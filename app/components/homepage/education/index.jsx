import { educations } from "@/utils/data/educations";
import { FiBookOpen, FiCalendar } from "react-icons/fi";
import SpotlightCard from "@/app/components/ui/spotlight-card";

export default function Education() {
  return (
    <section id="education" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          08 / Education
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Academic &amp; Technical Training
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {educations.map((edu) => (
          <SpotlightCard
            key={edu.id}
            spotlightColor="rgba(34, 211, 238, 0.14)"
            className="p-6"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <FiBookOpen className="h-4 w-4" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                    <FiCalendar className="h-3 w-3" />
                    {edu.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-white">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-300">
                  {edu.degree}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {edu.field}
                </p>
              </div>

              {edu.highlights && edu.highlights.length > 0 && (
                <p className="mt-4 border-t border-slate-800/80 pt-3 text-xs leading-5 text-slate-400">
                  {edu.highlights[0]}
                </p>
              )}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
