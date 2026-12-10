import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getProjects, type Project } from "@/lib/projects";

export const runtime = "nodejs";
const REPO = "art-ship-it/Codefolio";
const PATH = "data/projects.json";

async function saveProjects(projects: Project[]) {
  const token = process.env.CODEFOLIO_GITHUB_TOKEN;
  if (!token) throw new Error("Add CODEFOLIO_GITHUB_TOKEN to Vercel environment variables.");
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  const current = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`, { headers, cache: "no-store" });
  if (!current.ok) throw new Error("Could not read the project collection from GitHub.");
  const file = await current.json();
  const content = Buffer.from(JSON.stringify(projects, null, 2) + "\n").toString("base64");
  const saved = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`, {
    method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Update Codefolio projects", content, sha: file.sha })
  });
  if (!saved.ok) throw new Error("GitHub could not save the project collection. Check token permissions.");
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  return NextResponse.json(await getProjects());
}
export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const slug = String(body.slug || "").trim().toLowerCase();
    if (!title || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return NextResponse.json({ error: "Add a title and a valid URL slug." }, { status: 400 });
    const projects = await getProjects();
    const project: Project = {
      id: crypto.randomUUID(), title, slug, summary: String(body.summary || "").slice(0, 220),
      description: String(body.description || ""), category: String(body.category || "Project"),
      year: String(body.year || new Date().getFullYear()), status: body.status === "published" ? "published" : "draft",
      featured: Boolean(body.featured), url: String(body.url || ""), repository: String(body.repository || ""),
      technologies: Array.isArray(body.technologies) ? body.technologies.map(String).slice(0, 20) : [],
      code: String(body.code || ""), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
    if (projects.some((item) => item.slug === slug)) return NextResponse.json({ error: "That URL slug is already in use." }, { status: 409 });
    projects.unshift(project);
    await saveProjects(projects);
    return NextResponse.json(project, { status: 201 });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save project." }, { status: 500 }); }
}
export async function PATCH(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  try {
    const body = await request.json();
    const projects = await getProjects();
    const index = projects.findIndex((item) => item.id === body.id);
    if (index < 0) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    projects[index] = { ...projects[index], ...body, id: projects[index].id, updatedAt: new Date().toISOString() };
    await saveProjects(projects);
    return NextResponse.json(projects[index]);
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to update project." }, { status: 500 }); }
}
