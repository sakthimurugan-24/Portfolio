import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig } from 'framer-motion'
import {
  Braces, ChevronDown, Code2, Download, FolderGit2, Github, Layers3,
  Menu, Server, Terminal, X,
} from 'lucide-react'
import { profile, projects } from './portfolio'
import './styles.css'

const navigation = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

const resume = Object.values(
  import.meta.glob('./resume.pdf', { eager: true, query: '?url', import: 'default' }),
)[0]

function ExternalLink({ href, children, className = 'button' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Navigation() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }}>
      <div className="wrap nav-layout">
        <a href="#home" onClick={() => setOpen(false)} className="brand" aria-label="Sakthi Murugan A, home">
          <span className="brand-symbol"><Terminal size={19} /></span> sakthi<span className="accent">.</span>
        </a>
        <button id="menu-toggle" type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main">
          {navigation.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <ExternalLink className="button nav-github" href={profile.github}><Github size={17} /> GitHub</ExternalLink>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap" id="home" aria-labelledby="hero-title">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <div className="eyebrow"><span /> Personal portfolio</div>
        <h1 id="hero-title">Sakthi<br />Murugan <em>A.</em></h1>
        <p className="hero-copy">Java, Spring Boot, and problem solving. Explore my projects and coding profiles.</p>
        <div className="flex flex-wrap gap-3">
          <a className="button primary" href="#projects"><FolderGit2 size={18} /> View projects</a>
          {resume
            ? <a className="button" href={resume} download="Sakthi-Murugan-A-Resume.pdf"><Download size={18} /> Download résumé</a>
            : <button className="button" disabled><Download size={18} /> Résumé unavailable</button>}
        </div>
      </motion.div>
      <motion.div className="terminal" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }} aria-hidden="true">
        <div className="terminal-bar"><div className="terminal-dots"><i /><i /><i /></div><span>profile.js</span><Code2 size={15} /></div>
        <div className="terminal-body">
          <div><b>const</b> <span>developer</span> = {'{'}</div>
          <div className="indent">name: <strong>'{profile.name}'</strong>,</div>
          <div className="indent">stack: [<strong>'Java'</strong>, <strong>'Spring Boot'</strong>],</div>
          <div className="indent">practice: <strong>'LeetCode'</strong>,</div>
          <div>{'}'}</div>
          <div className="terminal-prompt"><span>❯</span><i /></div>
        </div>
      </motion.div>
    </section>
  )
}

function Section({ id, label, title, children }) {
  return (
    <section className="section wrap" id={id} aria-labelledby={id + '-title'}>
      <div className="eyebrow"><span />{label}</div>
      <h2 id={id + '-title'}>{title}</h2>
      {children}
    </section>
  )
}

const projectIcons = { layers: Layers3, server: Server, code: Braces }

function ProjectCard({ project }) {
  const Icon = projectIcons[project.icon]

  return (
    <motion.article className="project-card" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <div className={'project-art ' + project.icon}><Icon size={36} strokeWidth={1.4} aria-hidden="true" /></div>
      <div className="project-body">
        <p className="category">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <details>
          <summary>Repository links <ChevronDown size={16} aria-hidden="true" /></summary>
          <ExternalLink className="text-link" href={profile.github + '/' + project.repository}><Github size={16} /> View repository</ExternalLink>
          {project.related && <ExternalLink className="text-link" href={profile.github + '/' + project.related}>
            <Github size={16} /> View companion frontend
          </ExternalLink>}
        </details>
      </div>
    </motion.article>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <Section id="about" label="About" title="About me">
          <p className="section-copy">I'm Sakthi Murugan A. My public GitHub work includes Java exercises, Spring Boot projects, and a collection of LeetCode solutions.</p>
        </Section>
        <Section id="skills" label="Technology" title="Technical skills">
          <div className="skills-grid">
            {[[Braces, 'Java', 'Programming'], [Server, 'Spring Boot', 'Backend development'], [Github, 'GitHub', 'Code hosting']].map(([Icon, title, subtitle]) => (
              <article className="skill-card" key={title}>
                <span className="skill-icon"><Icon size={24} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{subtitle}</p></div>
              </article>
            ))}
          </div>
        </Section>
        <Section id="projects" label="GitHub" title="Selected projects">
          <div className="project-grid">{projects.map((project) => <ProjectCard key={project.repository} project={project} />)}</div>
        </Section>
        <Section id="contact" label="Contact" title="Find me online">
          <div className="flex flex-wrap gap-3">
            <ExternalLink className="button primary" href={profile.github}><Github size={18} /> GitHub</ExternalLink>
            <ExternalLink href={profile.leetcode}><Code2 size={18} /> LeetCode</ExternalLink>
          </div>
        </Section>
      </main>
      <footer className="wrap footer"><span>{profile.name}</span><a href="#home">Back to top</a></footer>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
