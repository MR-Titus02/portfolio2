import { projectsData } from "@/utils/data/projects-data";

const SITE_URL = "https://mrtitus.netlify.app";

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const projectRoutes = projectsData.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: project.flagship ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
