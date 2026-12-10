import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Command, Github, Sparkles } from "lucide-react";
import { getPublishedProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getPublishedProjects();
  return <main className="home-v2">
    <header className="nav-v2 shell">
      <Link className="wordmark" href="/"><span className="wordmark-icon"><Command size={17}/></span><span className="wordmark-name">codefolio<span className="wordmark-period">.</span></span></Link>
      <div className="nav-links"><a href="#work">Work</a><a href="#about">About</a><Link className="nav-admin" href="/admin">Private studio <ArrowUpRight size={14}/></Link></div>
    </header>
    <section className="hero-v2">
      <div className="hero-v2-inner shell">
        <div className="hero-v2-copy">
          <div className="hero-kicker"><span className="status-dot"/> INDEPENDENT CREATIVE PORTFOLIO <span className="kicker-year">NO. 001</span></div>
          <h1>A collection<br/>of things <em>I've</em><br/>created<span className="accent-dot">.</span></h1>
          <div className="hero-v2-bottom"><p>An independent portfolio showcasing projects, experiments and ideas brought to life.</p><a className="hero-scroll" href="#work"><span>EXPLORE THE WORK</span><span className="hero-scroll-icon"><ArrowDown size={17}/></span></a></div>
        </div>
        <div className="hero-v2-art" aria-hidden="true">
          <div className="hero-art-top"><span>CF / 2026</span><span>MADE WITH CURIOSITY</span></div>
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-orbit orbit-three"/>
          <div className="hero-art-core"><span className="hero-core-letter">C<span className="hero-core-period">.</span></span></div>
          <div className="hero-art-stamp">IDEAS<br/>INTO<br/><em>REALITY</em></div>
          <div className="hero-art-bottom"><span>DESIGN · CODE · EXPERIMENT</span><span>A WORK IN PROGRESS</span></div>
        </div>
      </div>
      <div className="hero-v2-index shell"><span>01 — A PERSONAL ARCHIVE</span><span>SCROLL TO DISCOVER <ArrowDownRight size={13}/></span></div>
    </section>
    <section className="work-v2" id="work"><div className="shell">
      <div className="work-v2-heading"><div><span className="eyebrow">A SELECTION OF RECENT WORK</span><h2>Made so far<span className="accent-dot">.</span></h2></div><span className="work-v2-count">INDEX / {String(projects.length).padStart(2,"0")}</span></div>
      {projects.length===0?<div className="work-v2-empty"><span className="empty-symbol">✳</span><div><span className="eyebrow">THE COLLECTION IS TAKING SHAPE</span><h3>Something interesting<br/><em>is on its way.</em></h3><p>Projects will appear here as they are finished and ready to share.</p></div><span className="empty-index">COMING SOON / 001</span></div>:<div className="work-v2-grid">{projects.map((project,index)=><article className="work-v2-card" key={project.id}>
        <Link href={`/projects/${project.slug}`} className={`work-v2-art art-tone-${index%4}`} aria-label={`View ${project.title}`}>
          <span className="work-art-index">PROJECT / {String(index+1).padStart(2,"0")}</span><span className="work-art-symbol">{project.title.slice(0,1)}</span><span className="work-art-category">{project.category.toUpperCase()}</span><span className="work-art-arrow"><ArrowUpRight size={20}/></span><span className="work-art-lines"/>
        </Link>
        <div className="work-v2-meta"><span>{project.category}</span><span>{project.year}</span></div><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3><p>{project.summary}</p>
      </article>)}</div>}
      <div className="work-v2-foot"><span>THE NEXT IDEA IS ALWAYS IN PROGRESS.</span><span>{String(projects.length).padStart(2,"0")} ITEMS IN THE INDEX</span></div>
    </div></section>
    <section className="about-v2" id="about"><div className="shell about-v2-inner"><div className="about-v2-side"><span className="about-v2-mark"><Sparkles size={18}/></span><span className="eyebrow">A LITTLE ABOUT THIS PLACE</span></div><div className="about-v2-main"><h2>Curiosity is<br/>a <em>starting point.</em></h2><div className="about-v2-copy"><p>This is a growing collection of things made out of curiosity. Small experiments, ambitious ideas and projects that started with a simple question: what if?</p><p>Some are polished, some are works in progress. All of them are part of the process of learning by making.</p><a className="about-v2-link" href="#work">BACK TO THE WORK <ArrowRight size={15}/></a></div></div></div></section>
    <footer className="footer-v2"><div className="shell footer-v2-inner"><Link className="wordmark" href="/"><span className="wordmark-icon"><Command size={17}/></span><span className="wordmark-name">codefolio<span className="wordmark-period">.</span></span></Link><span>AN ONGOING COLLECTION OF THINGS MADE.</span><a href="https://github.com/art-ship-it/Codefolio" target="_blank" rel="noreferrer">GITHUB <Github size={14}/></a><span>© 2026</span></div></footer>
  </main>;
}
