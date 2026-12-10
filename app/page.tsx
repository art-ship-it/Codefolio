import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Command, Github, MoveUpRight } from "lucide-react";
import { getPublishedProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getPublishedProjects();
  return <main className="folio">
    <header className="folio-nav">
      <Link className="folio-brand" href="/" aria-label="Codefolio home"><span className="folio-brand-mark"><Command size={19}/></span><span>codefolio<span className="folio-period">.</span></span></Link>
      <span className="folio-nav-note">INDEPENDENT DIGITAL PORTFOLIO <i/></span>
      <nav><a href="#work">Selected work</a><a href="#about">About</a><Link href="/admin" className="folio-admin">Studio <ArrowUpRight size={14}/></Link></nav>
    </header>

    <section className="folio-hero">
      <div className="folio-hero-grain"/>
      <div className="folio-hero-inner">
        <div className="folio-eyebrow"><span>PORTFOLIO / 2026</span><span>CURIOUS BY NATURE. BUILT BY HAND.</span></div>
        <h1>Ideas made<br/><em>into</em> something<span className="folio-accent">.</span></h1>
        <div className="folio-hero-bottom">
          <p>A collection of things I've created.<br/>Projects, experiments and ideas brought to life.</p>
          <a href="#work" className="folio-discover"><span>DISCOVER THE WORK</span><span className="folio-discover-icon"><ArrowDownRight size={19}/></span></a>
        </div>
        <div className="folio-orbit-art" aria-hidden="true"><div className="folio-orbit orbit-a"/><div className="folio-orbit orbit-b"/><div className="folio-orbit orbit-c"/><div className="folio-command"><Command size={83} strokeWidth={1.1}/></div><span className="folio-orbit-caption">THINK / MAKE / REPEAT</span></div>
        <div className="folio-hero-index"><span>01 — AN ONGOING COLLECTION</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
    </section>

    <section className="folio-work" id="work">
      <div className="folio-section-head"><div><span className="folio-label">01 / THE COLLECTION</span><h2>Selected work<span className="folio-accent">.</span></h2></div><p>A growing archive of projects<br/>and things made along the way.</p></div>
      {projects.length===0 ? <div className="folio-empty"><span className="folio-empty-number">001</span><div><span className="folio-label">THE FIRST CHAPTER</span><h3>Good things<br/><em>take shape.</em></h3><p>Projects will appear here as they are finished and ready to share.</p></div><span className="folio-empty-note">WORK IN PROGRESS ↗</span></div> : <div className="folio-project-grid">{projects.map((project,index)=><article className="folio-project" key={project.id}>
        <Link href={`/projects/${project.slug}`} className={`folio-project-art folio-art-${index%4}`} aria-label={`Explore ${project.title}`}>
          <span className="folio-project-number">0{index+1} / PROJECT</span>{project.assets?.[0] ? <img className="folio-project-cover" src={project.assets[0]} alt="" /> : <span className="folio-project-glyph">{project.title.slice(0,1)}</span>}<span className="folio-project-type">{project.category}</span><span className="folio-project-open"><MoveUpRight size={19}/></span><span className="folio-art-orbit"/>
        </Link>
        <div className="folio-project-meta"><span>{project.category}</span><span>{project.year}</span></div><h3><Link href={`/projects/${project.slug}`}>{project.title}<ArrowUpRight size={17}/></Link></h3><p>{project.summary}</p>
      </article>)}</div>}
      <div className="folio-work-foot"><span>{String(projects.length).padStart(2,"0")} PROJECTS IN THE INDEX</span><span>MORE TO COME. ALWAYS.</span></div>
    </section>

    <section className="folio-about" id="about"><div className="folio-about-top"><span className="folio-label">02 / THE THINKING</span><span>MADE WITH CURIOSITY <Command size={14}/></span></div><div className="folio-about-content"><h2>Not just finished things.<br/><em>Everything in between.</em></h2><div><p>This is a personal collection of work shaped by curiosity. Small experiments, ambitious ideas and projects that began with a question and grew into something real.</p><p>Some are polished. Some are still evolving. Every one of them is part of the process of learning by making.</p><a href="#work" className="folio-text-link">BACK TO THE COLLECTION <ArrowUpRight size={15}/></a></div></div></section>

    <footer className="folio-footer"><Link className="folio-brand" href="/"><span className="folio-brand-mark"><Command size={18}/></span><span>codefolio<span className="folio-period">.</span></span></Link><span>AN ONGOING COLLECTION OF THINGS MADE.</span><a href="https://github.com/art-ship-it/Codefolio" target="_blank" rel="noreferrer">GITHUB <Github size={15}/></a><span>© 2026</span></footer>
  </main>;
}
