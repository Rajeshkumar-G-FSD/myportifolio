import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { profile } from '../data/profile'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function Logo({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="text-3xl font-black italic leading-none tracking-tighter text-brand-600">
        {profile.initials}
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-extrabold ${light ? 'text-white' : 'text-ink'}`}>Rajeshkumar</span>
        <span className={`block text-[10px] font-medium ${light ? 'text-white/60' : 'text-slate-500'}`}>Build What's Next</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/85 shadow-sm shadow-black/5 backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  active === id ? 'text-brand-600' : 'text-slate-700 hover:text-brand-600'
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-brand-600 transition-all ${
                    active === id ? 'w-6' : 'w-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-600 shadow-md shadow-black/10 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg lg:inline-flex"
        >
          Hire Me <ArrowRight className="size-4" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="grid size-10 place-items-center rounded-full bg-white shadow ring-1 ring-black/5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-white px-5 pb-6 shadow-lg lg:hidden">
          <ul className="flex flex-col pt-2">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 font-semibold ${
                    active === id ? 'bg-brand-50 text-brand-600' : 'text-slate-700'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
