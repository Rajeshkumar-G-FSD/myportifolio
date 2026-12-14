import { useState } from 'react'
import { ArrowUp, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { Logo } from './Navbar'
import { Eyebrow, GithubIcon, LinkedinIcon, Reveal } from './ui'

const YEAR = new Date().getFullYear()

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: profile.location },
]

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // Opens the visitor's mail client with the message pre-filled (no backend needed).
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const input =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100'

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Let's Work Together</h2>
          <p className="mt-4 max-w-md text-slate-600">
            Looking for a technical lead or a full-stack / Android engineer? Send a message and I'll get back to you.
          </p>
          <ul className="mt-8 space-y-4">
            {channels.map(({ icon: I, label, value, href }) => {
              const Wrap = href ? 'a' : 'div'
              return (
                <li key={label}>
                  <Wrap
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-brand-200 hover:bg-brand-50/50"
                  >
                    <span className="grid size-12 place-items-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                      <I className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
                      <span className="block font-semibold group-hover:text-brand-600">{value}</span>
                    </span>
                  </Wrap>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal delay={120} as="form" onSubmit={submit} className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200/70 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Your name</span>
              <input required value={form.name} onChange={update('name')} className={input} placeholder="Jane Doe" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Email</span>
              <input required type="email" value={form.email} onChange={update('email')} className={input} placeholder="jane@company.com" />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-sm font-semibold">Message</span>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={update('message')}
              className={`${input} resize-none`}
              placeholder="Tell me about your project or role…"
            />
          </label>
          <button
            type="submit"
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
          >
            Send Message <Send className="size-4 transition group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <Logo light />
        <p className="text-sm text-white/50">
          © {YEAR} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-600">
            <LinkedinIcon className="size-4" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-600">
            <GithubIcon className="size-4" />
          </a>
          <a href="#home" aria-label="Back to top" className="grid size-10 place-items-center rounded-full bg-brand-600 transition hover:bg-brand-700">
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
