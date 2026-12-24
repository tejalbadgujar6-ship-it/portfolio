import { useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, GraduationCap, ExternalLink, Download, Sparkles } from 'lucide-react'
import { profile, skills, projects, education, certifications } from './data'

const groups = ['All', 'Frontend', 'Backend', 'Database', 'Programming', 'Tools']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [skillFilter, setSkillFilter] = useState('All')
  const shownSkills = skillFilter === 'All' ? skills : skills.filter(s => s.group === skillFilter)

  const closeMenu = () => setMenuOpen(false)
  return (
    <div className="site-shell">
      <header className="header">
        <a className="logo" href="#home"><span>TB</span> tejal<span className="logo-dot">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['About', 'Skills', 'Projects', 'Education', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="availability"><span/> OPEN TO INTERNSHIP OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Tejal<br/><em>Badgujar.</em></h1>
            <h2>{profile.role}</h2>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-light" href="#contact">Get in touch</a></div>
            <div className="socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a><span>Based in {profile.location}</span></div>
          </div>
          <div className="hero-art" aria-label="Developer illustration">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="art-card card-back"><span>BUILD</span><b>Ideas into<br/>experiences.</b></div>
            <div className="art-card card-front"><div className="code-top"><i/><i/><i/><span>developer.js</span></div><div className="code-lines"><p><b>const</b> developer = {'{'}</p><p className="indent">name: <strong>'Tejal'</strong>,</p><p className="indent">focus: <strong>'Web Dev'</strong>,</p><p className="indent">learning: <strong>'Every day'</strong></p><p>{'}'}</p><p className="code-comment">// always building ✦</p></div></div>
            <div className="floating-tag tag-react"><Code2 size={16}/> React</div><div className="floating-tag tag-stack"><Layers3 size={16}/> MERN Stack</div><div className="art-star">✳</div>
          </div>
          <a className="scroll-note" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label"><span>01</span> ABOUT ME</div>
          <div className="about-grid"><h2>Curious mind.<br/><em>Practical builder.</em></h2><div className="about-text"><p>I'm a Computer Engineering student interested in frontend and full-stack web development. I like turning ideas into useful, easy-to-use digital experiences.</p><p>I'm strengthening my skills through hands-on projects, problem solving and continuous learning. I'm currently looking for opportunities to learn, contribute and grow as a developer.</p><div className="mini-facts"><div><b>01</b><span>Project-focused learning</span></div><div><b>02</b><span>Continuous improvement</span></div><div><b>03</b><span>Team collaboration</span></div></div></div></div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-label"><span>02</span> MY TOOLKIT</div>
          <div className="section-heading"><h2>Skills & <em>technologies.</em></h2><p>Tools and technologies I'm learning and using to build projects.</p></div>
          <div className="skill-filters">{groups.map(g => <button className={skillFilter === g ? 'active' : ''} key={g} onClick={() => setSkillFilter(g)}>{g}</button>)}</div>
          <div className="skill-grid">{shownSkills.map((skill,i) => <div className="skill-card" key={skill.name}><span className="skill-index">{String(i+1).padStart(2,'0')}</span><b>{skill.name}</b><span>{skill.group}</span></div>)}</div>
          <div className="learning-note"><Sparkles size={17}/><span><b>Always learning:</b> Data Structures & Algorithms, backend development and building better user experiences.</span></div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-label"><span>03</span> SELECTED WORK</div>
          <div className="section-heading project-heading"><h2>Projects that show<br/><em>what I can build.</em></h2><p>A selection of academic and practice projects. Open the repository links to explore available source code.</p></div>
          <div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}><div className="project-card-top"><span>{project.number} / PROJECT</span><span className="project-symbol"><Code2 size={18}/></span></div><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tech-list">{project.stack.map(t => <span key={t}>{t}</span>)}</div><div className="project-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={15}/></a> : <span className="coming-soon">Repository link to be added</span>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a>}</div></article>)}</div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-label"><span>04</span> MY JOURNEY</div>
          <div className="section-heading"><h2>Education & <em>learning.</em></h2></div>
          <div className="education-card"><div className="edu-icon"><GraduationCap size={23}/></div><div><span className="edu-period">{education[0].period}</span><h3>{education[0].course}</h3><p>{education[0].institute}</p><small>{education[0].detail}</small></div></div>
          <div className="cert-row"><b>Additional learning</b>{certifications.map(c => <span key={c}>{c}</span>)}</div>
        </section>

        <section className="contact-section" id="contact"><div className="section-label"><span>05</span> CONTACT</div><div className="contact-content"><h2>Have an opportunity<br/>or an idea? <em>Let's connect.</em></h2><p>I'm interested in internships and opportunities where I can learn, contribute and build meaningful products.</p><a className="button button-white" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={17}/></a><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a></div></div><div className="contact-decoration">TB<span>.</span></div></section>
      </main>
      <footer><a className="logo" href="#home"><span>TB</span> tejal<span className="logo-dot">.</span></a><p>Designed & built with curiosity. © {new Date().getFullYear()} Tejal Badgujar.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
