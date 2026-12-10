export type Project = {
  id: string; title: string; slug: string; summary: string; description: string;
  category: string; year: string; status: "draft" | "published";
  featured: boolean; url?: string; repository?: string; technologies: string[];
  code?: string; showCode?: boolean; assets?: string[]; createdAt: string; updatedAt: string;
};

const DATA_URL = "https://raw.githubusercontent.com/art-ship-it/Codefolio/main/data/projects.json";

export async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch(DATA_URL, { cache: "no-store" });
    if (!response.ok) return [];
    const projects = await response.json();
    return Array.isArray(projects) ? projects : [];
  } catch { return []; }
}

export async function getPublishedProjects() {
  return (await getProjects()).filter(project => project.status === "published");
}
