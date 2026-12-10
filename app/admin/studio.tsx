"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, FileCode2, Github, ImagePlus, Upload, WandSparkles, X } from "lucide-react";

type Project = {
  id: string; title: string; slug: string; summary: string; description: string;
  status: "draft" | "published"; category: string; year: string;
  technologies: string[]; featured: boolean; url?: string; repository?: string;
  code?: string; showCode?: boolean; assets?: string[];
};
type SourceFile = { name: string; content: string };

const empty = {
  title: "", slug: "", summary: "", description: "", category: "Project",
  year: String(new Date().getFullYear()), status: "draft", featured: false,
  url: "", repository: "", technologies: "", code: "", showCode: false
};

const extensionTech: Record<string, string> = {
  ts: "TypeScript", tsx: "TypeScript", js: "JavaScript", jsx: "JavaScript",
  mjs: "JavaScript", cjs: "JavaScript", py: "Python", swift: "Swift",
  html: "HTML", htm: "HTML", css: "CSS", scss: "Sass", json: "JSON",
  md: "Markdown", java: "Java", kt: "Kotlin", go: "Go", rs: "Rust",
  cpp: "C++", c: "C", h: "C", cs: "C#", php: "PHP", rb: "Ruby",
  vue: "Vue", svelte: "Svelte", dart: "Dart", sh: "Shell", sql: "SQL"
};

function detectFromSource(source: string, filenames: string[] = []) {
  const found = new Set<string>();
  for (const name of filenames) {
    const ext = name.split(".").pop()?.toLowerCase() || "";
    if (extensionTech[ext]) found.add(extensionTech[ext]);
    if (name === "package.json") {
      try {
        const pkg = JSON.parse(source);
        const deps = { ...pkg.dependencies, ...pkg.devDependencies };
        if (deps.next) found.add("Next.js");
        if (deps.react) found.add("React");
        if (deps.vue) found.add("Vue");
        if (deps.svelte) found.add("Svelte");
        if (deps.tailwindcss) found.add("Tailwind CSS");
        if (deps.typescript) found.add("TypeScript");
      } catch {}
    }
  }
  const checks: [RegExp, string][] = [
    [/\bimport\s+.*from\s+['"]react['"]|\buseState\s*\(/, "React"],
    [/\bfrom\s+['"]next\//, "Next.js"],
    [/\binterface\s+\w+|:\s*(string|number|boolean)\b/, "TypeScript"],
    [/\bdef\s+\w+\s*\(|\bprint\s*\(/, "Python"],
    [/\bimport\s+SwiftUI\b|\bstruct\s+\w+\s*:\s*View/, "SwiftUI"],
    [/\bfunc\s+\w+\s*\(|\blet\s+\w+\s*=/, "Swift"],
    [/<html[\s>]|<!doctype html/i, "HTML"],
    [/[.#][\w-]+\s*\{[^}]*\b(color|margin|padding|display)\s*:/, "CSS"],
    [/\bpackage\s+main\b|\bfunc\s+main\s*\(/, "Go"],
    [/\bfn\s+main\s*\(|\blet\s+mut\s+/, "Rust"]
  ];
  for (const [pattern, tech] of checks) if (pattern.test(source)) found.add(tech);
  return [...found];
}

export default function AdminStudio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(empty);
  const [selectedId, setSelectedId] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sourceFiles, setSourceFiles] = useState<SourceFile[]>([]);
  const [assetPaths, setAssetPaths] = useState<string[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [selectedFile, setSelectedFile] = useState("");
  const [detectingRepo, setDetectingRepo] = useState(false);
  const router = useRouter();

  async function load() {
    const r = await fetch("/api/projects");
    if (r.status === 401) { router.refresh(); return; }
    if (r.ok) setProjects(await r.json());
  }
  useEffect(() => { load(); }, []);

  function change(key: string, value: string | boolean) {
    setForm(old => ({ ...old, [key]: value }));
  }
  function addTechnologies(items: string[]) {
    setForm(old => {
      const current = old.technologies.split(",").map(x => x.trim()).filter(Boolean);
      return { ...old, technologies: [...new Set([...current, ...items])].join(", ") };
    });
  }
  function edit(p: Project) {
    setSelectedId(p.id);
    setForm({
      title: p.title, slug: p.slug, summary: p.summary || "", description: p.description || "",
      category: p.category || "Project", year: p.year || "", status: p.status,
      featured: p.featured, url: p.url || "", repository: p.repository || "",
      technologies: (p.technologies || []).join(", "), code: p.code || "", showCode: Boolean(p.showCode)
    });
    setSourceFiles([]);
    setAssetPaths(p.assets || []);
    setSelectedFile("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function reset() {
    setSelectedId("");
    setForm(empty);
    setSourceFiles([]);
    setAssetPaths([]);
    setSelectedFile("");
    setMessage("");
  }
  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (files.length > 8) { setMessage("Choose up to 8 source files at a time."); return; }
    const loaded: SourceFile[] = [];
    for (const file of files) {
      if (file.size > 250_000) { setMessage(file.name + " is larger than 250 KB and was skipped."); continue; }
      try { loaded.push({ name: file.name, content: await file.text() }); } catch {}
    }
    setSourceFiles(loaded);
    if (loaded.length) {
      setSelectedFile(loaded[0].name);
      const combinedNames = loaded.map(f => f.name);
      const detected = loaded.flatMap(f => detectFromSource(f.content, [f.name]));
      addTechnologies([...new Set(detected)]);
      setMessage(loaded.length + " file(s) read in this browser. Choose a file below to use as a public code sample.");
      change("code", loaded[0].content);
    }
    event.target.value = "";
  }
  function selectSource(name: string) {
    setSelectedFile(name);
    const file = sourceFiles.find(item => item.name === name);
    if (file) {
      change("code", file.content);
      addTechnologies(detectFromSource(file.content, [file.name]));
    }
  }

  async function uploadImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!form.slug.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(form.slug.trim())) {
      setMessage("Add a valid project URL slug before uploading its images.");
      return;
    }
    if (assetPaths.length + files.length > 30) { setMessage("A project can have up to 30 images."); return; }
    setUploadingImages(true);
    let added = 0;
    for (const file of files) {
      if (!file.type.startsWith("image/")) { setMessage(file.name + " is not an image."); continue; }
      if (file.size > 3 * 1024 * 1024) { setMessage(file.name + " is larger than 3 MB."); continue; }
      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read image."));
          reader.onerror = () => reject(new Error("Could not read image."));
          reader.readAsDataURL(file);
        });
        const response = await fetch("/api/projects/assets", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug: form.slug.trim().toLowerCase(), name: file.name, mime: file.type, data: dataUrl.split(",")[1] })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Upload failed.");
        setAssetPaths(old => [...old, result.path]);
        added++;
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Image upload failed.");
      }
    }
    setUploadingImages(false);
    if (added) setMessage(added + " project image(s) uploaded. Save the project to add them to its gallery.");
  }
\n  async function detectRepository() {
    const match = form.repository.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
    if (!match) { setMessage("Enter a valid public GitHub repository URL first."); return; }
    setDetectingRepo(true);
    try {
      const response = await fetch("https://api.github.com/repos/" + match[1] + "/" + match[2].replace(/\.git$/, "") + "/languages");
      if (!response.ok) throw new Error("GitHub could not read that repository. Check that it is public.");
      const languages = Object.keys(await response.json());
      addTechnologies(languages);
      setMessage(languages.length ? "Detected " + languages.join(", ") + " from the repository." : "No languages were reported for that repository.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not detect repository technologies.");
    } finally { setDetectingRepo(false); }
  }
  function analyseCode(value: string) {
    change("code", value);
    addTechnologies(detectFromSource(value, selectedFile ? [selectedFile] : []));
  }
  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const payload = {
      ...form,
      technologies: form.technologies.split(",").map(x => x.trim()).filter(Boolean),
      code: form.showCode ? form.code.slice(0, 20000) : "",
      showCode: form.showCode,
      assets: assetPaths
    };
    const r = await fetch("/api/projects", {
      method: selectedId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selectedId ? { ...payload, id: selectedId } : payload)
    });
    const data = await r.json();
    setBusy(false);
    if (!r.ok) { setMessage(data.error || "Could not save."); return; }
    setMessage(selectedId ? "Project updated." : "Project saved to GitHub.");
    reset();
    load();
  }
  async function toggle(p: Project) {
    const status = p.status === "published" ? "draft" : "published";
    setBusy(true);
    const r = await fetch("/api/projects", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, status }) });
    const data = await r.json();
    setBusy(false);
    if (!r.ok) { setMessage(data.error || "Could not update."); return; }
    setMessage(status === "published" ? "Project published." : "Project moved to drafts.");
    load();
  }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); router.refresh(); }

  return <main className="studio">
    <header className="studio-nav"><a className="wordmark" href="/"><span className="wordmark-icon">C</span> codefolio<span className="wordmark-period">.</span></a><div><span className="studio-private">PRIVATE STUDIO</span><button className="logout" onClick={logout}>Sign out ↗</button></div></header>
    <section className="studio-intro"><span className="eyebrow">YOUR WORKSPACE / 01</span><h1>Make something<br/><em>worth sharing.</em></h1><p>Everything you make, collected and published on your terms.</p></section>
    <div className="studio-layout">
      <section className="studio-list"><div className="studio-section-title"><div><span className="eyebrow">THE COLLECTION</span><h2>Your projects <span>{projects.length.toString().padStart(2, "0")}</span></h2></div></div>
        {projects.length === 0 ? <div className="empty-state"><span>✳</span><h3>A blank page.</h3><p>Your first project starts on the right.</p></div> : projects.map(p => <article className="studio-project" key={p.id}><div><strong>{p.title}</strong><small>/{p.slug} · {p.category}</small></div><span className={p.status === "published" ? "published" : "draft"}>{p.status}</span><div className="studio-actions"><button disabled={busy} onClick={() => edit(p)}>Edit</button><button disabled={busy} onClick={() => toggle(p)}>{p.status === "published" ? "Unpublish" : "Publish"}</button></div></article>)}
      </section>
      <section className="studio-form-wrap"><span className="eyebrow">{selectedId ? "UPDATE YOUR PROJECT" : "CREATE SOMETHING NEW"}</span><h2>{selectedId ? "Edit project" : "New project"}<span className="accent-dot">.</span></h2>
        <form className="project-form" onSubmit={save}>
          <label>PROJECT NAME<input required value={form.title} onChange={e => change("title", e.target.value)} placeholder="e.g. A little experiment"/></label>
          <label>URL SLUG<input required value={form.slug} onChange={e => change("slug", e.target.value)} placeholder="a-little-experiment"/></label>
          <label>SHORT DESCRIPTION<input value={form.summary} onChange={e => change("summary", e.target.value)} placeholder="One sentence about the project"/></label>
          <label>FULL DESCRIPTION<textarea rows={4} value={form.description} onChange={e => change("description", e.target.value)} placeholder="Tell the story behind it..."/></label>
          <div className="form-two"><label>CATEGORY<input value={form.category} onChange={e => change("category", e.target.value)} placeholder="Software, Design..."/></label><label>YEAR<input value={form.year} onChange={e => change("year", e.target.value)}/></label></div>
          <section className="source-panel"><div className="source-panel-heading"><FileCode2 size={17}/><div><strong>Project source</strong><small>Connect a repository or add code directly.</small></div></div>
            <label>GITHUB REPOSITORY <input type="url" value={form.repository} onChange={e => change("repository", e.target.value)} placeholder="Optional · https://github.com/owner/repo"/></label>
            <button type="button" className="detect-button" onClick={detectRepository} disabled={detectingRepo}><Github size={15}/>{detectingRepo ? "Checking repository…" : "Detect technologies from GitHub"}</button>
            <div className="source-divider"><span>OR ADD FILES FROM YOUR COMPUTER</span></div>
            <label className="file-picker"><Upload size={17}/><span>Choose source files <small>Up to 8 text files, 250 KB each</small></span><input type="file" multiple accept=".ts,.tsx,.js,.jsx,.mjs,.py,.swift,.html,.css,.scss,.json,.md,.java,.kt,.go,.rs,.cpp,.c,.h,.cs,.php,.rb,.vue,.svelte,.dart,.sh,.sql,.txt,.xml,.yaml,.yml" onChange={handleFiles}/></label>
            {sourceFiles.length > 0 && <label>SELECT A FILE TO USE AS THE CODE SAMPLE<select value={selectedFile} onChange={e => selectSource(e.target.value)}>{sourceFiles.map(file => <option key={file.name} value={file.name}>{file.name}</option>)}</select></label>}
            <p className="source-warning">Files are read in your browser. Only the code sample you explicitly choose to publish is saved with this project. Other uploaded files are not stored.</p>
            <label>PASTE OR EDIT A CODE SAMPLE <textarea rows={7} value={form.code} onChange={e => analyseCode(e.target.value)} placeholder="Paste code here, or choose a file above…"/></label>
            <label className="check-label public-code-toggle"><input type="checkbox" checked={form.showCode} onChange={e => change("showCode", e.target.checked)}/> Display this code sample publicly on the project page</label>
          </section>
          <section className="source-panel project-assets-panel">
            <div className="source-panel-heading"><ImagePlus size={17}/><div><strong>Project images & files</strong><small>Upload the real images your project uses, such as cat.png.</small></div></div>
            <label className="file-picker"><ImagePlus size={17}/><span>{uploadingImages ? "Uploading images…" : "Choose project images"}<small>PNG, JPG, WEBP or GIF · up to 3 MB each</small></span><input type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif" disabled={uploadingImages} onChange={uploadImages}/></label>
            {assetPaths.length > 0 && <div className="project-assets-grid">{assetPaths.map((path, index) => <div className="project-asset-item" key={path}><img src={"https://raw.githubusercontent.com/art-ship-it/Codefolio/main/public" + path} alt={`Project asset ${index + 1}`}/><span title={path}>{path}</span><button type="button" aria-label="Remove image from project" onClick={() => setAssetPaths(old => old.filter(item => item !== path))}><X size={14}/></button></div>)}</div>}
            <p className="source-warning">Images are stored in this project's GitHub repository under public/project-assets/{form.slug || "project"}/. Your project can reference them using their path, for example <code>/project-assets/{form.slug || "project"}/cat.png</code>. Save the project after uploading.</p>
          </section>
          <label>TECHNOLOGIES <input value={form.technologies} onChange={e => change("technologies", e.target.value)} placeholder="Detected automatically · edit as needed"/></label>
          <p className="form-note"><WandSparkles size={13}/> Technologies are suggested from your repository, file types and code. You can change them.</p>
          <label>LIVE PROJECT URL <input type="url" value={form.url} onChange={e => change("url", e.target.value)} placeholder="Optional · https://"/></label>
          <label className="select-label">VISIBILITY <select value={form.status} onChange={e => change("status", e.target.value)}><option value="draft">Draft · only visible in studio</option><option value="published">Published · visible to everyone</option></select></label>
          <label className="check-label"><input type="checkbox" checked={form.featured} onChange={e => setForm(old => ({ ...old, featured: e.target.checked }))}/> Feature this project</label>
          {message && <p className="form-message">{message}</p>}
          <button className="publish-button" disabled={busy}>{busy ? "Saving…" : selectedId ? "Save changes ↗" : form.status === "published" ? "Publish project ↗" : "Save project ↗"}</button>
          {selectedId && <button type="button" className="cancel-edit" onClick={reset}>Cancel editing</button>}
          <p className="form-note">Project details are saved to your GitHub collection. Code samples are public only when you tick the box above.</p>
        </form>
      </section>
    </div>
  </main>;
}
