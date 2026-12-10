import { getPublishedProjects } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Command } from "lucide-react";
import ShootTheFruit from "@/components/shoot-the-fruit";

export const dynamicParams = true;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = (await getPublishedProjects()).find(item => item.slug === slug);
  if (!project) notFound();
  return <main className="detail-page">
    <nav className="nav shell"><Link className="folio-brand" href="/" aria-label="Codefolio home"><span className="folio-brand-mark"><Command size={19}/></span><span>codefolio<span className="folio-period">.</span></span></Link><Link href="/#work" className="detail-back"><ArrowLeft size={14}/> ALL PROJECTS</Link></nav>
    <article className="detail-content">
      <span className="eyebrow">{project.category} / {project.year}</span>
      <h1>{project.title}<span className="accent-dot">.</span></h1>
      <p className="detail-summary">{project.summary || (slug === "shoot-the-fruit" ? "A quick-fire fruit clicking game, built with Pygame Zero." : "")}</p>
      {slug === "shoot-the-fruit" && <ShootTheFruit />}
      {project.assets && project.assets.length > 0 && <section className="detail-project-assets" aria-label="Project images">{project.assets.map((src, index) => <figure key={src}><img src={src} alt={`${project.title} project image ${index + 1}`}/></figure>)}</section>}
      <div className="detail-rule"/>
      <div className="detail-description">{project.description.split("\n").map((line, i) => <p key={i}>{line}</p>)}</div>
      {project.technologies.length > 0 && <div className="detail-tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div>}
      {project.showCode && project.code && <section className="public-code"><div className="public-code-heading"><span>SELECTED SOURCE</span><span>CODE SAMPLE</span></div><pre className="code-sample"><code>{project.code}</code></pre></section>}
      <div className="detail-actions">{project.url && <a href={project.url} target="_blank" rel="noreferrer">VISIT PROJECT <ArrowUpRight size={15}/></a>}{project.repository && <a href={project.repository} target="_blank" rel="noreferrer">SOURCE CODE <Github size={15}/></a>}</div>
    </article>
  </main>;
}
