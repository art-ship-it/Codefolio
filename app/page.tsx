import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Command, Github, Layers3, Plus, Sparkles } from "lucide-react";

const projects = [
  { number: "01", title: "A new beginning", category: "Featured project", type: "Coming soon", description: "The first project in a growing collection. Something interesting is taking shape.", tone: "project-cream", mark: "01" },
  { number: "02", title: "Made with curiosity", category: "Experiments", type: "In the works", description: "Small ideas, unexpected discoveries and experiments worth sharing.", tone: "project-lilac", mark: "✳" },
  { number: "03", title: "The next thing", category: "Independent work", type: "Coming soon", description: "A space for the things that do not fit neatly into a category.", tone: "project-green", mark: "↗" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <Link className="wordmark" href="/"><span className="wordmark-icon"><Command size={17}/></span> codefolio<span className="wordmark-period">.</span></Link>
        <div className="nav-links"><a href="#work">Selected work</a><a href="#about">About</a><Link className="nav-admin" href="/admin">Studio <ArrowUpRight size={14}/></Link></div>
      </nav>

      <section className="hero shell">
        <div className="hero-kicker"><span className="status-dot"/> AN INDEPENDENT DIGITAL PORTFOLIO <span className="kicker-year">EST. 2026</span></div>
        <h1>A home for<br/>everything <span className="serif-word">you build.</span></h1>
        <div className="hero-bottom">
          <p className="hero-copy">A considered collection of projects, experiments and ideas brought to life. Made with curiosity. Shared with purpose.</p>
          <a className="round-link" href="#work" aria-label="Explore projects"><ArrowDownRight size={23}/></a>
        </div>
        <div className="hero-index"><span>01 / 03</span><span>SCROLL TO EXPLORE</span></div>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Selected work<span className="accent-dot">.</span></h2></div><span className="section-count">A FEW THINGS, SO FAR</span></div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-art ${project.tone}`}>
                  <span className="art-index">CF / {project.number}</span><span className="art-mark">{project.mark}</span><span className="art-caption">A WORK IN PROGRESS</span>
                  <span className="art-corner"><ArrowUpRight size={19}/></span>
                </div>
                <div className="project-meta"><span>{project.category}</span><span>{project.type}</span></div>
                <h3>{project.title}</h3><p>{project.description}</p>
              </article>
            ))}
          </div>
          <div className="collection-footer"><span>MORE GOOD THINGS ARE ON THE WAY.</span><span>03 PROJECTS <ArrowUpRight size={13}/></span></div>
        </div>
      </section>

      <section className="about-section shell" id="about">
        <div className="about-label"><Sparkles size={15}/> THE THINKING</div>
        <div className="about-content"><h2>Built out of<br/><span className="serif-word">what if?</span></h2><div><p>Codefolio is a living archive of ideas made real. A place for digital projects, creative experiments, useful tools and whatever comes next.</p><p>No single discipline. No fixed destination. Just the satisfaction of making something worthwhile.</p><a className="text-link" href="#work">Explore the collection <ArrowRight size={16}/></a></div></div>
      </section>

      <footer className="footer"><div className="shell footer-inner"><Link className="wordmark" href="/"><span className="wordmark-icon"><Command size={17}/></span> codefolio<span className="wordmark-period">.</span></Link><span>AN ONGOING COLLECTION OF THINGS MADE.</span><a href="https://github.com/art-ship-it/Codefolio" target="_blank" rel="noreferrer">GITHUB <Github size={14}/></a><span>© 2026 CODEFOLIO</span></div></footer>
    </main>
  );
}
