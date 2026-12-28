import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Globe,
  Mail,
  BookOpen,
  ExternalLink,
} from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import { profile, experiences, projects, skillGroups } from './data/portfolio'

function SocialLink({ href, label, children }) {
  return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex items-center gap-2 text-sm text-stone-600 transition hover:text-orange-700">{children}<span>{label}</span><ArrowUpRight size={13} /></a>
}

function Hero() {
  return (
    <section id="home" className="section-shell grid min-h-[660px] items-center gap-12 py-24 md:grid-cols-[1.25fr_0.75fr]">
      <div>
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> Computer Science · IIT Bombay
        </div>
        <p className="mb-4 text-sm font-medium text-orange-700">HELLO, I'M {profile.name.toUpperCase()}</p>
        <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-stone-950 sm:text-6xl lg:text-7xl">
          {profile.role}<span className="text-orange-600">.</span>
          <span className="mt-3 block text-stone-400">AI/ML enthusiast.</span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-stone-600">{profile.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-orange-700">Explore my work <ArrowRight size={16} /></a>
          <a href={profile.resume} className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-800 transition hover:border-stone-900" download>Download resume <ArrowDown size={15} /></a>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          <SocialLink href={profile.github} label="GitHub"><GitBranch size={16} /></SocialLink>
          <SocialLink href={profile.linkedin} label="LinkedIn"><Globe size={16} /></SocialLink>
          <SocialLink href={profile.medium} label="Medium"><BookOpen size={16} /></SocialLink>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-4 rounded-[2rem] bg-orange-100/70 blur-2xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-7 shadow-xl shadow-stone-200/50">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">A little about me</span>
            <span className="text-2xl text-orange-600">✳</span>
          </div>
          <div className="my-12 flex h-36 w-36 items-center justify-center rounded-full bg-orange-100 text-5xl font-semibold tracking-tight text-orange-800">CG</div>
          <h2 className="text-2xl font-semibold tracking-tight">{profile.name}</h2>
          <p className="mt-2 text-sm leading-6 text-stone-500">Curious about technology, thoughtful engineering, and ideas that make a difference.</p>
          <div className="mt-7 grid grid-cols-2 gap-3 border-t border-stone-100 pt-5">
            <div><p className="text-xs text-stone-400">BASE</p><p className="mt-1 text-sm font-medium">India</p></div>
            <div><p className="text-xs text-stone-400">FOCUS</p><p className="mt-1 text-sm font-medium">Software + AI</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section-shell section-space border-t border-stone-200">
      <SectionHeading eyebrow="01 / About" title="A bit about me." description="I like understanding how things work, learning by building, and turning technical ideas into useful experiences." />
      <div className="grid gap-8 md:grid-cols-2">
        <p className="leading-8 text-stone-600">I'm a Computer Science undergraduate at IIT Bombay. My experience spans software development and AI-focused projects, including mobile-app tooling, performance insights, semantic search, and retrieval-augmented generation.</p>
        <p className="leading-8 text-stone-600">I'm currently interested in strengthening my software engineering fundamentals while continuing to explore machine learning systems. Outside code, I enjoy reading, writing, and documenting what I learn.</p>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section-shell section-space border-t border-stone-200">
      <SectionHeading eyebrow="02 / Experience" title="Where I've been learning." description="A few experiences that have shaped the way I approach engineering and problem-solving." />
      <div className="space-y-4">
        {experiences.map((item) => (
          <article key={item.company} className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-200/40 md:grid-cols-[190px_1fr]">
            <div><p className="text-sm font-medium text-stone-800">{item.period}</p><span className="mt-2 inline-block rounded-full bg-orange-50 px-2.5 py-1 text-xs text-orange-800">{item.type}</span></div>
            <div><h3 className="text-lg font-semibold tracking-tight">{item.company}</h3><p className="mt-1 text-sm text-stone-500">{item.role}</p><p className="mt-4 leading-7 text-stone-600">{item.description}</p>
              {item.tags.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-600">{tag}</span>)}</div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="section-shell section-space border-t border-stone-200">
      <SectionHeading eyebrow="03 / Selected work" title="Things I've built." description="A selection of projects across AI/ML and software engineering. Project descriptions and links should reflect the final public implementations." />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.name} className="group flex min-h-[300px] flex-col rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-stone-200/50">
            <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">{project.category}</span><span className="text-sm text-stone-300">0{index + 1}</span></div>
            <h3 className="mt-8 text-xl font-semibold tracking-tight">{project.name}</h3>
            <p className="mt-3 flex-1 leading-7 text-stone-600">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-600">{tag}</span>)}</div>
            <a href={project.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-800 transition group-hover:text-orange-700"><GitBranch size={16} /> GitHub <ExternalLink size={13} /></a>
            <p className="mt-2 text-xs text-stone-400">{project.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-shell section-space border-t border-stone-200">
      <SectionHeading eyebrow="04 / Toolkit" title="Tools I work with." description="A snapshot of technologies I've used or explored. I'll keep refining this list as I build more." />
      <div className="grid gap-4 md:grid-cols-3">
        {skillGroups.map(group => <div key={group.label} className="rounded-2xl border border-stone-200 bg-white p-6"><h3 className="font-semibold">{group.label}</h3><div className="mt-5 flex flex-wrap gap-2">{group.items.map(skill => <span key={skill} className="rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-700">{skill}</span>)}</div></div>)}
      </div>
    </section>
  )
}

function Writing() {
  return (
    <section id="writing" className="section-shell section-space border-t border-stone-200">
      <SectionHeading eyebrow="05 / Writing" title="Notes from the journey." description="I also enjoy reflecting on experiences and sharing what I learn along the way." />
      <a href={profile.medium} target="_blank" rel="noreferrer" className="group flex flex-col justify-between gap-6 rounded-2xl border border-stone-200 bg-white p-7 transition hover:border-orange-200 hover:shadow-lg sm:flex-row sm:items-center">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">Medium · Personal reflection</p><h3 className="mt-3 text-xl font-semibold tracking-tight">So, That Was My Placement Journey…</h3><p className="mt-2 text-sm leading-6 text-stone-600">A reflection on the preparation, uncertainty, lessons, and experiences behind my placement journey.</p></div>
        <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-stone-700 group-hover:text-orange-700">Read on Medium <ArrowUpRight size={16} /></span>
      </a>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section-shell section-space border-t border-stone-200">
      <div className="rounded-[2rem] bg-stone-900 px-7 py-12 text-white sm:px-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">06 / Contact</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Have an interesting idea or opportunity?</h2>
        <p className="mt-5 max-w-xl leading-7 text-stone-300">I'd be happy to connect, exchange ideas, or talk about software and AI/ML.</p>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:bg-orange-100"><Mail size={16} /> Say hello <ArrowUpRight size={15} /></a>
        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-stone-700 pt-6">
          <SocialLink href={profile.github} label="GitHub"><GitBranch size={15} /></SocialLink>
          <SocialLink href={profile.linkedin} label="LinkedIn"><Globe size={15} /></SocialLink>
          <SocialLink href={profile.medium} label="Medium"><BookOpen size={15} /></SocialLink>
        </div>
      </div>
      <footer className="flex flex-col gap-2 py-8 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.</span>
        <a href="#home" className="transition hover:text-stone-800">Back to top ↑</a>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Writing />
        <Contact />
      </main>
    </div>
  )
}
