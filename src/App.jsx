import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Linkedin, Github, Mail, Send, FileText, ExternalLink, Play } from 'lucide-react'
import {
  profile,
  highlights,
  experience,
  featuredProjects,
  moreProjects,
  hackathons,
  stack,
  contributions,
} from './data'
import './App.css'

const GitHubCalendar = lazy(() => import('react-github-calendar'))

const TABS = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'wins', label: 'Wins' },
  { id: 'about', label: 'About' },
]

const tabFromHash = () => {
  const id = window.location.hash.slice(1)
  return TABS.some((tab) => tab.id === id) ? id : 'work'
}

const XLogo = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const External = ({ href, children, ...props }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
)

const Tags = ({ items }) => (
  <ul className="tags">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
)

const ProjectLinks = ({ title, repo, live, demo }) => (
  (repo || live || demo) && (
    <div className="card-links">
      {demo && <External href={demo} className="btn btn-sm" aria-label={`${title} demo video`}><Play size={15} /> Demo</External>}
      {repo && <External href={repo} className="btn btn-sm" aria-label={`${title} code on GitHub`}><Github size={15} /> Code</External>}
      {live && <External href={live} className="btn btn-sm" aria-label={`${title} live site`}><ExternalLink size={15} /> Live</External>}
    </div>
  )
)

const Skills = () => (
  <>
    <h2 className="section-title">Skills</h2>
    <dl className="card skills">
      {stack.map((group) => (
        <div className="skill-row" key={group.category}>
          <dt className={`skill-${group.color}`}>{group.category}</dt>
          <dd><Tags items={group.items} /></dd>
        </div>
      ))}
    </dl>
  </>
)

const Work = () => (
  <>
    <h2 className="section-title">Experience</h2>
    <div className="card">
      {experience.map((job) => (
        <article className="job" key={job.company}>
          <div className="job-head">
            <h3>{job.role}</h3>
            <span className="meta">{job.period}</span>
          </div>
          <p className="meta">{job.company}</p>
          <ul className="points">
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
    </div>

    <Skills />

    <h2 className="section-title">Featured projects</h2>
    {featuredProjects.map((project) => (
      <article className="card feature" key={project.title}>
        <div className="feature-head">
          <div>
            <h3>{project.title} {project.badge && <span className="badge">{project.badge}</span>}</h3>
            <p className="meta">{project.kind}</p>
          </div>
          <ProjectLinks {...project} />
        </div>
        <dl className="story">
          <dt>Problem</dt><dd>{project.problem}</dd>
          <dt>Build</dt><dd>{project.build}</dd>
          <dt>Result</dt><dd>{project.outcome}</dd>
        </dl>
        <Tags items={project.tags} />
      </article>
    ))}
    <a className="btn" href="#projects">See {moreProjects.length} more projects →</a>

    <h2 className="section-title">Contributions</h2>
    <div className="card calendar">
      <Suspense fallback={<p className="meta">Loading contributions…</p>}>
        <GitHubCalendar username={profile.github} blockSize={10} blockMargin={4} fontSize={14} colorScheme="light" />
      </Suspense>
    </div>
  </>
)

const Projects = () => (
  <>
    <h2 className="section-title">More projects</h2>
    <div className="grid">
      {moreProjects.map((project) => (
        <article className="card tile" key={project.title}>
          {project.badge && <span className="badge">{project.badge}</span>}
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Tags items={project.tags} />
          <ProjectLinks {...project} />
        </article>
      ))}
    </div>
  </>
)

const Wins = () => (
  <>
    <h2 className="section-title">Hackathons</h2>
    <ul className="card rows">
      {hackathons.map((event) => (
        <li key={event.name}>
          <External href={event.url}>
            <span className="row-name">{event.name}</span>
            <span className="meta">{event.org}</span>
            {event.won && <span className="badge">Won</span>}
            <ExternalLink size={14} />
          </External>
        </li>
      ))}
    </ul>
  </>
)

const OpenSource = () => (
  <>
    <h2 className="section-title">Open source</h2>
    <ul className="card rows">
      {contributions.map((item) => (
        <li key={item.repo}>
          <External href={`https://github.com/${item.repo}/pulls?q=is%3Apr+author%3A${profile.github}`}>
            <span className="row-name">{item.repo}</span>
            <span className="meta">{item.description}</span>
            <ExternalLink size={14} />
          </External>
        </li>
      ))}
    </ul>
  </>
)

const About = () => (
  <>
    <h2 className="section-title">Hi, I'm Jayant</h2>
    <div className="card prose">
      <p>I build full-stack and AI agent systems, mostly Python and FastAPI on the backend, React and TypeScript on the front.</p>
      <p>From May 2025 to April 2026 I worked at an early-stage AI agent startup. I joined when it was an idea, helped take it to MVP and then to market, and built a way for beta users' reports to turn into fixes for developers.</p>
      <p>After that, at Lemken India, I built IEMAS, an energy monitoring system, plus maintenance tools. It ships as web, Android and iOS apps and runs on the company's own servers with local AI.</p>
      <p>Outside work I build my own things. InfrGate lets apps switch between AI providers. Tele-Shell is an AI agent for the terminal, with a safety layer so it can't run destructive commands. Walnut is a lending app where the numbers stay encrypted.</p>
      <p>I also love hackathons: I've won eight out of more than fifteen. Making agents safe to trust is what I care about most.</p>
      <p>Away from the keyboard, I travel and shoot photos.</p>
    </div>
  </>
)

const Tabs = ({ active }) => {
  const navRef = useRef(null)
  const [slider, setSlider] = useState(null)

  // Place the sliding pill under the active tab
  useLayoutEffect(() => {
    const nav = navRef.current
    const place = () => {
      const link = nav.querySelector('[aria-current="page"]')
      if (link) setSlider({ width: link.offsetWidth, transform: `translateX(${link.offsetLeft}px)` })
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(nav)
    nav.querySelectorAll('a').forEach((a) => observer.observe(a))
    return () => observer.disconnect()
  }, [active])

  return (
    <div className="tabs-wrap">
      <nav className="tabs" aria-label="Sections" ref={navRef}>
        {slider && <span className="tab-slider" style={slider} aria-hidden="true" />}
        {TABS.map((tab) => (
          <a key={tab.id} href={`#${tab.id}`} aria-current={active === tab.id ? 'page' : undefined}>
            {tab.label}
          </a>
        ))}
      </nav>
    </div>
  )
}

const VIEWS = { work: Work, projects: Projects, wins: Wins, opensource: OpenSource, about: About }

function App() {
  const [activeTab, setActiveTab] = useState(tabFromHash)

  useEffect(() => {
    const onHashChange = () => setActiveTab(tabFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const View = VIEWS[activeTab]

  return (
    <div className="app">
      <header className="hero">
        <img src="/profile_picture.jpg" alt="Jayant Kurekar" className="avatar" width="180" height="180" />
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <div className="actions">
            <External href={profile.resume} className="btn btn-primary"><FileText size={17} /> Resume</External>
            <a href={`mailto:${profile.email}`} className="btn"><Mail size={17} /> Email me</a>
            <External href={profile.links.github} className="btn btn-icon" aria-label="GitHub"><Github size={18} /></External>
            <External href={profile.links.linkedin} className="btn btn-icon" aria-label="LinkedIn"><Linkedin size={18} /></External>
            <External href={profile.links.x} className="btn btn-icon" aria-label="X"><XLogo /></External>
            <External href={profile.links.telegram} className="btn btn-icon" aria-label="Telegram"><Send size={18} /></External>
          </div>
        </div>
      </header>

      <ul className="highlights">
        {highlights.map((item) => (
          <li key={item.value}>
            <a href="#wins"><strong>{item.value}</strong><span>{item.label}</span></a>
          </li>
        ))}
      </ul>

      <Tabs active={activeTab} />

      <main className="view" key={activeTab}>
        <View />
      </main>

      <footer className="footer">© 2026 {profile.name}</footer>
    </div>
  )
}

export default App
