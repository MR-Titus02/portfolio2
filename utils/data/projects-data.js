export const projectsData = [
  {
    id: 1,
    slug: "nexora",
    featuredRank: "01",
    flagship: true,
    name: "Nexora",
    subtitle: "Self-Hosted Automation & Infrastructure Platform",
    categories: ["Infrastructure Engineering", "DevOps", "Automation"],
    status: "Operational · Ongoing Standardization",
    statusType: "operational",
    role: "Infrastructure & DevOps Engineer (Solo Architect)",
    shortDescription:
      "A self-hosted three-server Debian 13 infrastructure platform engineered for containerized application deployment, queue-mode workflow automation, isolated database services, CI/CD pipelines, and uptime monitoring.",
    overview:
      "Nexora is a self-hosted infrastructure environment designed to support application deployment, workflow automation, database services, and infrastructure monitoring across multiple Linux servers. The project focuses on building a practical, maintainable infrastructure platform using containerization, automated deployments, and strict service isolation.",
    problem:
      "Running multiple full-stack applications, AI-connected workflows, and databases on ad-hoc hosting leads to brittle deployments, poor service isolation, and high operational overhead. Nexora was engineered to provide a reproducible, self-hosted production foundation with automated CI/CD, isolated data layers, and verifiable recovery.",
    architectureSummary:
      "Distributed across three Debian 13 Linux servers with role separation, internal-only data networks, non-root containers, and Caddy reverse proxying.",
    servers: [
      {
        name: "Server 01",
        responsibility: "Workflow Automation",
        technologies: ["n8n (Queue Mode)", "PostgreSQL", "Redis", "Caddy"],
        details: "Main n8n instance with two dedicated worker containers backed by Redis queues and PostgreSQL.",
      },
      {
        name: "Server 02",
        responsibility: "Database & API Services",
        technologies: ["PostgreSQL", "Redis", "Hono", "Caddy"],
        details: "Isolated application database environment with dedicated credentials and Hono API runtime.",
      },
      {
        name: "Server 03",
        responsibility: "Application Hosting & Monitoring",
        technologies: ["Dashboard", "Uptime Kuma", "Caddy"],
        details: "Frontend application hosting, sanitized operations dashboard, and continuous Uptime Kuma monitoring.",
      },
    ],
    implementations: [
      "Deployed n8n in queue mode with a main instance and two worker nodes.",
      "Configured dedicated PostgreSQL and Redis instances for automation infrastructure.",
      "Established a separate application database environment with dedicated access credentials.",
      "Prepared a containerized Hono API deployment environment behind Caddy.",
      "Integrated GitHub Actions with GitHub Container Registry (GHCR) using reusable deployment workflows.",
      "Enforced digest-pinned container images for deterministic, tamper-resistant releases.",
      "Implemented health checks and automated deployment rollback verification.",
      "Configured daily automated database backups and verified restore/backup operation.",
      "Hardened runtime using non-root containers and internal-only access for PostgreSQL and Redis.",
      "Implemented continuous infrastructure and service monitoring with Uptime Kuma.",
    ],
    challenges: [
      {
        challenge: "Ensuring zero-drift, reliable deployments across multiple services without manual SSH steps.",
        solution:
          "Built reusable GitHub Actions workflows that publish digest-pinned images to GHCR, run post-deploy health checks, and verify rollback paths.",
      },
      {
        challenge: "Isolating workflow automation workloads from core application databases.",
        solution:
          "Separated automation (Server 01) from application data/APIs (Server 02), kept PostgreSQL and Redis strictly on internal networks, and enforced non-root container execution.",
      },
    ],
    technologies: [
      "Debian 13",
      "Docker",
      "Docker Compose",
      "n8n",
      "PostgreSQL",
      "Redis",
      "Hono",
      "Caddy",
      "GitHub Actions",
      "GHCR",
      "Uptime Kuma",
    ],
    demonstrates: [
      "Multi-server infrastructure design",
      "Containerized application deployment",
      "CI/CD engineering with GHCR",
      "Database and service isolation",
      "Queue-mode automation infrastructure",
      "Deployment reliability and recovery practices",
    ],
    statusDetail:
      "Core three-server infrastructure is deployed and operational. Standardization of reusable deployment workflows across additional applications is ongoing.",
    diagramType: "nexora",
    demo: "",
    code: "",
  },
  {
    id: 2,
    slug: "mediaflow-ai",
    featuredRank: "02",
    flagship: false,
    name: "MediaFlow AI",
    subtitle: "AI-Powered Media & Content Automation Platform",
    categories: ["Artificial Intelligence", "Workflow Automation", "SaaS"],
    status: "In Development",
    statusType: "in-development",
    role: "Founder & Full-Stack / AI Engineer",
    shortDescription:
      "An AI-powered SaaS platform designed to help businesses—especially restaurants and cafés—streamline social media content creation, caption generation, and automated content workflows.",
    overview:
      "MediaFlow AI is an AI-powered platform being developed to simplify and automate social media content creation and management. The goal is to help businesses, particularly restaurants and cafés, streamline content generation and eventually automate parts of their social media operations.",
    problem:
      "Small hospitality businesses like restaurants and cafés struggle to consistently produce engaging social media captions, scripts, and campaign ideas while managing daily operations. Relying on a single LLM provider also creates cost inefficiencies and single-point availability risks.",
    architectureSummary:
      "Full-stack React + Node.js/Express + PostgreSQL application paired with a task-specific multi-provider LLM routing layer and n8n workflow automation.",
    implementations: [
      "Generate social media content, captions, and structured content ideas using AI.",
      "Organize and manage content generation tasks within a PostgreSQL-backed workspace.",
      "Designing task-specific model routing across multiple AI providers (lightweight models for summaries, capable models for long-form scripts).",
      "Designing provider fallback strategies to handle rate limits and availability issues.",
      "Integrating n8n workflow automation for future scheduling and publishing pipelines.",
    ],
    challenges: [
      {
        challenge: "Balancing generation quality, latency, and API cost across diverse content tasks.",
        solution:
          "Architecting a task-specific model router that dispatches summaries, captions, and long-form scripts to the most suitable LLM provider with fallback policies.",
      },
      {
        challenge: "Decoupling long-running content and publishing workflows from synchronous HTTP requests.",
        solution:
          "Integrating n8n automation pipelines to handle asynchronous content workflows and future multi-channel publishing.",
      },
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "LLM APIs",
      "n8n",
      "Workflow Automation",
    ],
    demonstrates: [
      "AI API integration",
      "Multi-provider LLM experimentation",
      "Workflow automation with n8n",
      "SaaS product architecture",
      "Practical business-focused AI applications",
    ],
    statusDetail:
      "Actively in development. Core content generation and workspace architecture are underway; multi-provider routing, publishing automation, and advanced scheduling are ongoing development goals rather than completed production features.",
    diagramType: "mediaflow",
    demo: "",
    code: "",
  },
  {
    id: 3,
    slug: "unimind-ai",
    featuredRank: "03",
    flagship: false,
    name: "UniMind AI",
    subtitle: "AI-Powered Educational Assistant",
    categories: ["Artificial Intelligence", "Education Technology"],
    status: "Deployed · Iterating",
    statusType: "deployed",
    role: "Full-Stack & AI Engineer",
    shortDescription:
      "An AI-powered educational assistant combining a React frontend, Node.js/Express backend, Firebase/Firestore storage, and Gemini API to support students with learning tasks.",
    overview:
      "UniMind AI is an educational assistant designed to provide AI-powered interactions that support students with learning-related tasks. The application combines a modern web interface, backend services, cloud data storage, and generative AI integrations.",
    problem:
      "Students often need structured, context-aware explanations and file-assisted study support, but generic chat interfaces lack educational focus, persistent study context, and resilient provider handling.",
    architectureSummary:
      "React frontend communicating with a Node.js & Express API layer, Firebase/Firestore for cloud persistence and file workflows, and Gemini API with alternative LLM provider experimentation.",
    implementations: [
      "Developed a responsive React-based frontend tailored for student study workflows.",
      "Built a Node.js and Express backend to orchestrate AI prompts and application logic.",
      "Integrated Firebase and Firestore for cloud data storage and session persistence.",
      "Implemented file-related functionality to support learning materials.",
      "Integrated Gemini API for AI-powered educational interactions.",
      "Experimented with alternative AI providers and resolved deployment & provider availability issues.",
    ],
    challenges: [
      {
        challenge: "Handling AI provider rate limits and availability issues in a deployed environment.",
        solution:
          "Troubleshot deployment configurations and experimented with alternative LLM providers to improve reliability.",
      },
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Firebase",
      "Firestore",
      "Gemini API",
      "LLM Integrations",
    ],
    demonstrates: [
      "AI integration into educational applications",
      "Full-stack development",
      "Cloud database integration",
      "Third-party API integration",
      "Deployment and troubleshooting",
    ],
    statusDetail:
      "Developed and deployed, with ongoing improvements and continued AI provider experimentation.",
    diagramType: "unimind",
    demo: "https://uni-mind.onrender.com/",
    code: "",
  },
  {
    id: 4,
    slug: "dreamroute",
    featuredRank: "04",
    flagship: false,
    name: "DreamRoute",
    subtitle: "AI-Powered Career Guidance Platform",
    categories: ["AI Applications", "Education Technology", "Full-Stack"],
    status: "Restructuring",
    statusType: "archived",
    role: "Full-Stack Engineer",
    shortDescription:
      "A career guidance platform combining structured career data, interactive React Flow roadmaps, OpenAI-assisted guidance, OAuth + JWT/RBAC security, and AWS infrastructure exposure.",
    overview:
      "DreamRoute is a career guidance platform designed to help users explore educational and career opportunities through an AI-powered interface. The platform combines structured career information, interactive visualizations, and AI-assisted guidance.",
    problem:
      "Students and early-career professionals often struggle to connect their current education and interests to concrete, step-by-step career pathways. Static articles fail to visualize branching paths or adapt to individual goals.",
    architectureSummary:
      "React frontend with React Flow interactive graphs, Express REST backend with MySQL, OpenAI API integration, Google/GitHub OAuth + JWT/RBAC security, and AWS (EC2, S3) infrastructure exposure.",
    implementations: [
      "Built an interactive React frontend with career-flow visualizations powered by React Flow.",
      "Developed an Express backend connected to a relational MySQL database.",
      "Integrated OpenAI API for personalized career and learning path guidance.",
      "Implemented Google and GitHub authentication alongside JWT and role-based access control (RBAC).",
      "Added API rate limiting and request protection for backend security.",
      "Gained hands-on AWS infrastructure exposure including EC2 and S3.",
    ],
    challenges: [
      {
        challenge: "Representing complex, multi-branch career progressions in an intuitive UI.",
        solution:
          "Used React Flow to render interactive, node-based career roadmaps that users can explore visually.",
      },
      {
        challenge: "Protecting AI-backed endpoints and user accounts from abuse.",
        solution:
          "Combined OAuth (Google & GitHub), JWT with RBAC, and backend API rate limiting.",
      },
    ],
    technologies: [
      "React",
      "Express",
      "MySQL",
      "OpenAI API",
      "React Flow",
      "JWT",
      "RBAC",
      "AWS (EC2, S3)",
    ],
    demonstrates: [
      "AI-powered application development",
      "Authentication and authorization (OAuth, JWT, RBAC)",
      "Backend security practices & rate limiting",
      "Interactive frontend visualization",
      "Database-driven application architecture",
    ],
    statusDetail:
      "Archived — currently being restructured with an updated architecture and scope.",
    diagramType: "dreamroute",
    demo: "",
    code: "https://github.com/MR-Titus02/DreamRoute",
  },
];
