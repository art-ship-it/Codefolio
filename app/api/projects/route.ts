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

function cleanCode(value: unknown, showCode: boolean) {
  if (!showCode || typeof value !== "string") return "";
  if (value.length > 20000) throw new Error("Code samples must be 20,000 characters or fewer.");
  return value;
}
function normalise(body: Record<string, unknown>, existing?: Project): Project {
  const title = String(body.title ?? existing?.title ?? "").trim();
  const slug = String(body.slug ?? existing?.slug ?? "").trim().toLowerCase();
  const showCode = body.showCode === undefined ? Boolean(existing?.showCode) : Boolean(body.showCode);
  const code = body.code === undefined ? (showCode ? existing?.code || "" : "") : cleanCode(body.code, showCode);
  return {
    ...(existing || {} as Project),
    id: existing?.id || crypto.randomUUID(),
    title, slug,
    summary: String(body.summary ?? existing?.summary ?? "").slice(0, 220),
    description: String(body.description ?? existing?.description ?? "").slice(0, 12000),
    category: String(body.category ?? existing?.category ?? "Project").slice(0, 60),
    year: String(body.year ?? existing?.year ?? new Date().getFullYear()).slice(0, 4),
    status: (body.status ?? existing?.status) === "published" ? "published" : "draft",
    featured: body.featured === undefined ? Boolean(existing?.featured) : Boolean(body.featured),
    url: String(body.url ?? existing?.url ?? "").slice(0, 500),
    repository: String(body.repository ?? existing?.repository ?? "").slice(0, 500),
    technologies: Array.isArray(body.technologies) ? body.technologies.map(String).slice(0, 20) : existing?.technologies || [],
    code, showCode,
    assets: Array.isArray(body.assets) ? body.assets.filter((item): item is string => typeof item === "string" && item.startsWith("/project-assets/")).slice(0, 30) : existing?.assets || [],
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  return NextResponse.json(await getProjects());
}
export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  try {
    const body = await request.json();
    const project = normalise(body);
    if (!project.title || !project.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) return NextResponse.json({ error: "Add a title and a valid URL slug." }, { status: 400 });
    const projects = await getProjects();
    if (projects.some(item => item.slug === project.slug)) return NextResponse.json({ error: "That URL slug is already in use." }, { status: 409 });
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
    const index = projects.findIndex(item => item.id === body.id);
    if (index < 0) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    const project = normalise(body, projects[index]);
    if (!project.title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) return NextResponse.json({ error: "Add a title and a valid URL slug." }, { status: 400 });
    if (projects.some((item, i) => i !== index && item.slug === project.slug)) return NextResponse.json({ error: "That URL slug is already in use." }, { status: 409 });
    projects[index] = project;
    await saveProjects(projects);
    return NextResponse.json(project);
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to update project." }, { status: 500 }); }
}
