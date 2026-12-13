export default function ArchitectureDiagram({ type }) {
  if (type === "nexora") {
    const mobileNodes = [
      {
        id: "SERVER 01 · AUTOMATION",
        accent: "border-emerald-500/45 text-emerald-300",
        dot: "bg-emerald-400",
        os: "Debian 13 · Docker Compose",
        primary: "n8n Main + 2 Queue Workers",
        services: ["PostgreSQL", "Redis Queue"],
        notes: ["Internal-only DB & Redis network", "Caddy reverse proxy"],
      },
      {
        id: "SERVER 02 · DATA & API",
        accent: "border-cyan-500/45 text-cyan-300",
        dot: "bg-cyan-400",
        os: "Debian 13 · Docker Compose",
        primary: "Hono API Runtime (Containerized)",
        services: ["App PostgreSQL", "Redis Cache"],
        notes: ["Dedicated app DB credentials", "Verified daily automated backups"],
      },
      {
        id: "SERVER 03 · HOSTING & OPS",
        accent: "border-indigo-400/45 text-indigo-300",
        dot: "bg-indigo-400",
        os: "Debian 13 · Observability",
        primary: "Web Apps & Operations Dashboard",
        services: ["Uptime Kuma · Health Probes"],
        notes: ["Monitors all cluster nodes", "Caddy HTTPS ingress"],
      },
    ];

    return (
      <div className="space-y-6">
        {/* 3-Server Topology Diagram */}
        <div className="rounded-xl border border-slate-800 bg-[#060a14] p-4 sm:p-6">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[11px] text-emerald-400 sm:text-xs">
              SYSTEM ARCHITECTURE // 3-SERVER DEBIAN 13 TOPOLOGY (SANITIZED)
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              Non-root Containers · Internal DB Networks
            </span>
          </div>

          {/* Mobile & Tablet Vertical Topology (Zero Horizontal Scroll) */}
          <div className="flex flex-col items-center lg:hidden font-mono">
            {/* Edge Node */}
            <div className="w-full rounded-lg border border-cyan-500/50 bg-slate-900/90 px-4 py-3 text-center">
              <div className="text-xs font-bold text-slate-100">
                HTTPS Traffic / Caddy Edge
              </div>
              <div className="mt-0.5 text-[10px] text-slate-400">
                TLS Termination &amp; Reverse Proxy
              </div>
            </div>

            {/* Vertical Connector */}
            <div className="flex flex-col items-center py-1.5" aria-hidden="true">
              <div className="h-5 w-px border-l border-dashed border-cyan-400/70" />
              <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </div>

            {/* 3 Stacked Server Nodes */}
            <div className="w-full space-y-3">
              {mobileNodes.map((node) => (
                <div
                  key={node.id}
                  className={`rounded-xl border bg-[#0b1120] p-4 ${node.accent.split(" ")[0]}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${node.accent.split(" ")[1]}`}>
                      {node.id}
                    </span>
                    <span className={`h-2 w-2 rounded-full ${node.dot}`} />
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-400">{node.os}</div>

                  <div className="mt-3 rounded-md border border-slate-700/80 bg-slate-900/90 px-3 py-2 text-center text-[11px] font-medium text-slate-100">
                    {node.primary}
                  </div>

                  <div
                    className={`mt-2 grid gap-2 ${
                      node.services.length > 1 ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {node.services.map((svc) => (
                      <div
                        key={svc}
                        className="rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-center text-[10px] text-slate-300"
                      >
                        {svc}
                      </div>
                    ))}
                  </div>

                  <ul className="mt-3 space-y-1 text-[10px] text-slate-400">
                    {node.notes.map((n) => (
                      <li key={n}>• {n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Horizontal SVG Topology */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 920 330"
              className="w-full h-auto"
              role="img"
              aria-label="Nexora three-server Debian 13 infrastructure architecture diagram"
            >
              <defs>
                <marker
                  id="arrow-cyan"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee" />
                </marker>
              </defs>

              {/* Internet / Edge */}
              <rect x="340" y="14" width="240" height="44" rx="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.2" />
              <text x="460" y="34" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="monospace" fontWeight="bold">
                HTTPS Traffic / Caddy Edge
              </text>
              <text x="460" y="50" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                TLS Termination &amp; Reverse Proxy
              </text>

              {/* Connectors from Edge to 3 Servers with live animated data flow */}
              <path d="M 400 58 L 160 106" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="6 4" className="animate-dash-flow" markerEnd="url(#arrow-cyan)" />
              <path d="M 460 58 L 460 106" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="6 4" className="animate-dash-flow" markerEnd="url(#arrow-cyan)" />
              <path d="M 520 58 L 760 106" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="6 4" className="animate-dash-flow" markerEnd="url(#arrow-cyan)" />

              {/* Server 01 */}
              <rect x="24" y="112" width="272" height="196" rx="10" fill="#0b1120" stroke="#10b981" strokeWidth="1.3" />
              <text x="40" y="136" fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">
                SERVER 01 · AUTOMATION
              </text>
              <text x="40" y="152" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Debian 13 · Docker Compose
              </text>
              <rect x="40" y="166" width="240" height="36" rx="6" fill="#111827" stroke="#334155" />
              <text x="160" y="188" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                n8n Main + 2 Queue Workers
              </text>
              <rect x="40" y="212" width="114" height="34" rx="6" fill="#111827" stroke="#334155" />
              <text x="97" y="233" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                PostgreSQL
              </text>
              <rect x="166" y="212" width="114" height="34" rx="6" fill="#111827" stroke="#334155" />
              <text x="223" y="233" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                Redis Queue
              </text>
              <text x="40" y="276" fill="#64748b" fontSize="10" fontFamily="monospace">
                • Internal-only DB &amp; Redis network
              </text>
              <text x="40" y="292" fill="#64748b" fontSize="10" fontFamily="monospace">
                • Caddy reverse proxy
              </text>

              {/* Server 02 */}
              <rect x="324" y="112" width="272" height="196" rx="10" fill="#0b1120" stroke="#22d3ee" strokeWidth="1.3" />
              <text x="340" y="136" fill="#22d3ee" fontSize="12" fontFamily="monospace" fontWeight="bold">
                SERVER 02 · DATA &amp; API
              </text>
              <text x="340" y="152" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Debian 13 · Docker Compose
              </text>
              <rect x="340" y="166" width="240" height="36" rx="6" fill="#111827" stroke="#334155" />
              <text x="460" y="188" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                Hono API Runtime (Containerized)
              </text>
              <rect x="340" y="212" width="114" height="34" rx="6" fill="#111827" stroke="#334155" />
              <text x="397" y="233" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                App PostgreSQL
              </text>
              <rect x="466" y="212" width="114" height="34" rx="6" fill="#111827" stroke="#334155" />
              <text x="523" y="233" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                Redis Cache
              </text>
              <text x="340" y="276" fill="#64748b" fontSize="10" fontFamily="monospace">
                • Dedicated app DB credentials
              </text>
              <text x="340" y="292" fill="#64748b" fontSize="10" fontFamily="monospace">
                • Verified daily automated backups
              </text>

              {/* Server 03 */}
              <rect x="624" y="112" width="272" height="196" rx="10" fill="#0b1120" stroke="#818cf8" strokeWidth="1.3" />
              <text x="640" y="136" fill="#a5b4fc" fontSize="12" fontFamily="monospace" fontWeight="bold">
                SERVER 03 · HOSTING &amp; OPS
              </text>
              <text x="640" y="152" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Debian 13 · Observability
              </text>
              <rect x="640" y="166" width="240" height="36" rx="6" fill="#111827" stroke="#334155" />
              <text x="760" y="188" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace">
                Web Apps &amp; Operations Dashboard
              </text>
              <rect x="640" y="212" width="240" height="34" rx="6" fill="#111827" stroke="#334155" />
              <text x="760" y="233" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
                Uptime Kuma · Health Probes
              </text>
              <text x="640" y="276" fill="#64748b" fontSize="10" fontFamily="monospace">
                • Monitors all cluster nodes
              </text>
              <text x="640" y="292" fill="#64748b" fontSize="10" fontFamily="monospace">
                • Caddy HTTPS ingress
              </text>
            </svg>
          </div>
        </div>

        {/* CI/CD Deployment Pipeline Diagram */}
        <div className="rounded-xl border border-slate-800 bg-[#060a14] p-4 sm:p-6">
          <div className="mb-3 font-mono text-[11px] text-cyan-400 sm:text-xs">
            CI/CD DEPLOYMENT PIPELINE // DIGEST-PINNED &amp; ROLLBACK-VERIFIED
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 font-mono text-xs">
            {[
              { step: "01", title: "GitHub Push", desc: "Reusable workflow triggered" },
              { step: "02", title: "Build & Push", desc: "Non-root image → GHCR" },
              { step: "03", title: "Digest Pin", desc: "Immutable SHA256 release" },
              { step: "04", title: "Deploy", desc: "Docker Compose rollout" },
              { step: "05", title: "Verify / Rollback", desc: "Health check + recovery" },
            ].map((stage) => (
              <div
                key={stage.step}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-3"
              >
                <span className="text-[10px] text-emerald-400">STAGE {stage.step}</span>
                <div className="mt-1 font-semibold text-white">{stage.title}</div>
                <div className="mt-1 text-[11px] text-slate-400">{stage.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "mediaflow") {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#060a14] p-4 sm:p-6">
        <div className="mb-3 font-mono text-xs text-cyan-400">
          AI ARCHITECTURE DIRECTION // TASK-SPECIFIC MULTI-PROVIDER ROUTING
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="text-[10px] text-emerald-400">CLIENT</div>
            <div className="mt-1 font-semibold text-white">React Workspace</div>
            <div className="mt-1 text-[11px] text-slate-400">
              Content briefs, captions, campaign tasks
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="text-[10px] text-cyan-400">API &amp; DATA</div>
            <div className="mt-1 font-semibold text-white">Node / Express + PG</div>
            <div className="mt-1 text-[11px] text-slate-400">
              Task routing, persistence &amp; fallback rules
            </div>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-slate-900/60 p-3.5">
            <div className="text-[10px] text-amber-300">LLM ROUTER (IN DEV)</div>
            <div className="mt-1 font-semibold text-white">Multi-Provider</div>
            <div className="mt-1 text-[11px] text-slate-400">
              Lightweight summaries · Caption models · Long-form scripts
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="text-[10px] text-indigo-300">AUTOMATION</div>
            <div className="mt-1 font-semibold text-white">n8n Pipelines</div>
            <div className="mt-1 text-[11px] text-slate-400">
              Async workflows &amp; future publishing
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#060a14] p-4 sm:p-6">
      <div className="mb-3 font-mono text-xs text-cyan-400">
        APPLICATION ARCHITECTURE OVERVIEW
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 font-mono text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="text-[10px] text-emerald-400">FRONTEND</div>
          <div className="mt-1 font-semibold text-white">
            {type === "dreamroute" ? "React + React Flow" : "React Web UI"}
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            {type === "dreamroute"
              ? "Interactive career-flow visualizations & auth"
              : "Student study interface & file workflows"}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="text-[10px] text-cyan-400">BACKEND &amp; AI</div>
          <div className="mt-1 font-semibold text-white">
            {type === "dreamroute" ? "Express + OpenAI API" : "Node / Express + Gemini"}
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            {type === "dreamroute"
              ? "JWT, RBAC, OAuth, rate limiting"
              : "Prompt orchestration & provider fallback"}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="text-[10px] text-indigo-300">DATA &amp; CLOUD</div>
          <div className="mt-1 font-semibold text-white">
            {type === "dreamroute" ? "MySQL + AWS (EC2/S3)" : "Firebase & Firestore"}
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            {type === "dreamroute"
              ? "Relational career data & cloud storage"
              : "Cloud persistence & file handling"}
          </div>
        </div>
      </div>
    </div>
  );
}
