import { skillCategories } from "@/utils/data/skills";
import SpotlightCard from "@/app/components/ui/spotlight-card";

export default function Skills() {
  return (
    <section id="skills" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          04 / Technical Skills
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Categorized Technology Stack
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Organized by engineering domain — covering full-stack development, AI &amp; LLM integration, workflow automation, Linux infrastructure, DevOps, and security.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {skillCategories.map((group) => (
          <SpotlightCard
            key={group.category}
            spotlightColor="rgba(34, 211, 238, 0.14)"
            className="p-5"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              {group.category}
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
