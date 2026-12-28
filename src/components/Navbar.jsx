import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Writing', '#writing'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#home" className="text-lg font-semibold tracking-tight">
          <span className="text-stone-900">charishma</span><span className="text-orange-600">.</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-stone-600 transition hover:text-stone-950">{label}</a>
          ))}
          <a href="#contact" className="inline-flex items-center gap-1 rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-700">
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </div>
        <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {open && (
        <div className="section-shell flex flex-col gap-4 border-t border-stone-200 py-5 md:hidden">
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="text-sm text-stone-700">{label}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="text-sm font-medium text-orange-700">Let’s talk ↗</a>
        </div>
      )}
    </header>
  )
}
