import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Rocket, Lightbulb, Braces, ExternalLink, GraduationCap, Award, MapPin, Download, ChevronDown } from "lucide-react";
import ParticlePortrait from "./components/ParticlePortrait";
import CodeLab from "./components/CodeLab";
import { projects } from "./data/portfolio";

const nav = ["About", "Tech Lab", "Projects", "Journey", "Contact"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "React", "Node.js", "Firebase", "MongoDB"];
  const filtered = projects.filter(p => filter === "All" || p.stack.includes(filter));

  return (
    <>
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header">
        <a className="brand" href="#home"><span>R</span> RICHA YADAV<span className="brand-dot">.</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span/> OPEN TO LEARNING & OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Richa<br/><span>Yadav.</span></h1>
            <div className="hero-role"><span className="role-line"/> Software Developer <b>·</b> Creative Thinker</div>
            <p className="hero-description">I turn curious ideas into thoughtful digital experiences. I love learning new technologies, solving problems and building products that can make everyday life better.</p>
            <p className="hero-quote">“Dream beyond limits. Learn without stopping. Build what you believe in.”</p>
            <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button-ghost" href="#contact">Get in touch <Mail size={16}/></a></div>
            <div className="social-links"><a href="https://github.com/richa246807-dev" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://linkedin.com/in/richa-yadav-2122b4276" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="https://leetcode.com/u/Richa1234Yadav" target="_blank" rel="noreferrer"><Code2 size={17}/> LeetCode</a></div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid"/>
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="portrait-frame"><ParticlePortrait imageUrl="/images/richa-profile.webp"/></div>
            <div className="float-chip chip-code"><Braces size={17}/><span>Building with code</span></div>
            <div className="float-chip chip-idea"><Lightbulb size={17}/><span>Ideas → Impact</span></div>
            <div className="float-chip chip-rocket"><Rocket size={17}/><span>Keep creating</span></div>
            <div className="visual-caption"><span>01 / THE CREATOR</span><span>INTERACTIVE PORTRAIT ↗</span></div>
          </div>
          <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <ChevronDown size={15}/></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 — A LITTLE ABOUT ME</div>
          <div className="section-heading-row"><h2>Curious mind.<br/><span>Builder's heart.</span></h2><p className="section-intro">I enjoy the space where technology meets creativity — understanding a problem, exploring possibilities and shaping an idea into something useful.</p></div>
          <div className="about-grid">
            <article className="about-card large-card"><Sparkles className="card-icon"/><h3>More than just code.</h3><p>I am interested in building complete experiences: from the first idea and user journey to the interface, logic and details that make a product feel right.</p><span className="card-index">01 / MINDSET</span></article>
            <article className="about-card"><Code2 className="card-icon"/><h3>Always learning.</h3><p>Exploring full-stack development, programming fundamentals and practical problem solving.</p><span className="card-index">02 / GROWTH</span></article>
            <article className="about-card"><Lightbulb className="card-icon"/><h3>Creative by nature.</h3><p>I like asking “what if?” and looking for thoughtful ways to turn ideas into experiences.</p><span className="card-index">03 / CREATIVITY</span></article>
          </div>
        </section>

        <section className="section-wrap tech-section" id="tech-lab">
          <div className="section-kicker">02 — EXPLORE MY TOOLKIT</div>
          <div className="section-heading-row"><h2>Technologies<br/><span>in practice.</span></h2><p className="section-intro">Choose a technology, explore a small code example, edit it and understand the idea behind it. These are curated practice exercises, not a claim of completed work history.</p></div>
          <CodeLab/>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-kicker">03 — SELECTED WORK</div>
          <div className="section-heading-row"><h2>Ideas made<br/><span>real.</span></h2><p className="section-intro">A selection of product ideas and applications that reflect my interest in practical, user-focused development.</p></div>
          <div className="filter-row">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "filter active" : "filter"}>{f}</button>)}</div>
          <div className="project-grid">{filtered.map((p, i) => <article className={`project-card ${p.accent}`} key={p.name}>
            <div className="project-top"><span>PROJECT / 0{i+1}</span><span className="project-status">{p.status}</span></div>
            <div className="project-symbol">{i === 0 ? "⌂" : i === 1 ? "◉" : "✳"}</div>
            <p className="project-type">{p.type}</p><h3>{p.name}</h3><p className="project-description">{p.description}</p>
            <div className="project-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
            <div className="project-details"><strong>Key areas</strong>{p.details.map(d => <p key={d}>↗ {d}</p>)}</div>
          </article>)}</div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <div className="section-kicker">04 — THE JOURNEY SO FAR</div>
          <div className="section-heading-row"><h2>Learning.<br/><span>Growing. Creating.</span></h2><p className="section-intro">Every milestone is a reminder to stay curious, keep showing up and continue improving.</p></div>
          <div className="journey-grid">
            <div className="education-card"><GraduationCap/><span className="eyebrow">EDUCATION</span><h3>B.Tech — Computer Science & Engineering</h3><p>Lucknow Institute of Technology</p><span className="journey-foot">Academic journey · Uttar Pradesh</span></div>
            <div className="experience-card"><Award/><span className="eyebrow">INTERNSHIP</span><h3>CodeAlpha</h3><p>Full Stack Development Internship</p><span className="journey-foot">Completed · 11 October 2026</span></div>
          </div>
          <div className="gallery-heading"><div><span className="eyebrow">MOMENTS & MILESTONES</span><h3>A few moments along the way.</h3></div><span className="gallery-note">PERSONAL JOURNEY / 03 FRAMES</span></div>
          <div className="photo-gallery">
            <figure><img src="/images/award-presentation.webp" alt="Richa receiving an award at Lucknow Institute of Technology"/><figcaption><span>01</span><div><strong>A moment to remember</strong><small>Award presentation · Lucknow Institute of Technology</small></div></figcaption></figure>
            <figure><img src="/images/award-medal.webp" alt="Award medal and institute certificate"/><figcaption><span>02</span><div><strong>Recognition</strong><small>Award medal</small></div></figcaption></figure>
            <figure><img src="/images/campus-visit.webp" alt="Richa visiting the IIT Kanpur campus"/><figcaption><span>03</span><div><strong>Beyond the classroom</strong><small>Campus visit · IIT Kanpur</small></div></figcaption></figure>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="section-kicker">05 — LET'S CONNECT</div>
          <div className="contact-panel"><div><span className="eyebrow">HAVE AN IDEA OR OPPORTUNITY?</span><h2>Let's build<br/><span>something meaningful.</span></h2><p>I am always interested in learning, collaborating and exploring thoughtful ideas.</p></div><div className="contact-links"><a href="mailto:richa.yadav@example.com"><Mail/> Email me <ArrowUpRight/></a><a href="https://linkedin.com/in/richa-yadav-2122b4276" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a href="https://github.com/richa246807-dev" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a></div></div>
          <div className="contact-location"><MapPin size={15}/> Lucknow, Uttar Pradesh, India <span>·</span> Open to opportunities</div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#home"><span>R</span> RICHA YADAV<span className="brand-dot">.</span></a><p>Designed with curiosity. Built with code.</p><a href="#home" className="back-top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Richa Yadav</small></footer>
    </>
  );
}

export default App;
