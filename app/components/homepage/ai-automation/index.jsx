import { FiCpu, FiGitBranch, FiLayers } from "react-icons/fi";
import SpotlightCard from "@/app/components/ui/spotlight-card";

const pillars = [
  {
    icon: FiCpu,
    title: "Multi-Provider LLM Experimentation",
    description:
      "Designing task-specific model routing rather than locking into a single provider — matching lightweight models to summaries, specialized models to captions, and higher-capability models to long-form generation with fallback strategies.",
    tags: ["Gemini API", "OpenAI API", "Prompt Engineering", "Provider Fallback"],
  },
  {
    icon: FiGitBranch,
    title: "Queue-Mode Workflow Automation",
    description:
      "Operating n8n in queue mode with a main instance, two dedicated workers, Redis queues, and PostgreSQL — automating repetitive operational and content workflows reliably.",
    tags: ["n8n Queue Mode", "Redis", "PostgreSQL", "Event Pipelines"],
  },
  {
    icon: FiLayers,
    title: "Applied AI Product Engineering",
    description:
      "Integrating generative AI into practical full-stack applications like MediaFlow AI, UniMind AI, and DreamRoute — combining structured databases, auth, rate limiting, and real user interfaces.",
    tags: ["MediaFlow AI", "UniMind AI", "DreamRoute", "AI Agents"],
  },
];

export default function AiAutomationSection() {
  return (
    <section id="ai-automation" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          05 / AI &amp; Automation
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Intelligent Applications &amp; Workflow Orchestration
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Moving beyond isolated AI demos by combining LLM integrations, multi-provider experimentation, and self-hosted automation pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <SpotlightCard
              key={pillar.title}
              spotlightColor="rgba(16, 185, 129, 0.15)"
              className="p-6"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[10px] text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
