import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 30;

const REPO = "art-ship-it/Codefolio";
const MAX_BYTES = 3 * 1024 * 1024;
const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif"
};

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  try {
    const body = await request.json();
    const slug = String(body.slug || "").toLowerCase();
    const name = String(body.name || "image").replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 80);
    const mime = String(body.mime || "");
    const base64 = String(body.data || "");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return NextResponse.json({ error: "Save a valid project slug before uploading images." }, { status: 400 });
    const ext = MIME_EXT[mime];
    if (!ext) return NextResponse.json({ error: "Use a JPG, PNG, WEBP or GIF image." }, { status: 415 });
    if (!base64 || base64.length > Math.ceil(MAX_BYTES * 4 / 3) + 16) return NextResponse.json({ error: "Images must be 3 MB or smaller." }, { status: 413 });
    const bytes = Buffer.from(base64, "base64");
    if (!bytes.length || bytes.length > MAX_BYTES) return NextResponse.json({ error: "Images must be 3 MB or smaller." }, { status: 413 });
    const token = process.env.CODEFOLIO_GITHUB_TOKEN;
    if (!token) throw new Error("GitHub storage is not configured. Check CODEFOLIO_GITHUB_TOKEN.");
    const safeName = name.replace(/\.(jpe?g|png|webp|gif)$/i, "").replace(/\.+/g, "-") || "image";
    const filename = `${safeName}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const path = `public/project-assets/${slug}/${filename}`;
    const response = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" },
      body: JSON.stringify({ message: `Add project asset: ${filename}`, content: bytes.toString("base64"), branch: "main" })
    });
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      throw new Error(detail.message || "GitHub could not store this image. Check the repository token permissions.");
    }
    return NextResponse.json({ path: `/project-assets/${slug}/${filename}`, name: filename, size: bytes.length }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to upload image." }, { status: 500 });
  }
}
