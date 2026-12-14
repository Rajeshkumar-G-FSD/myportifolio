import { useState } from 'react'
import { ArrowRight, LayoutGrid, MapPin } from 'lucide-react'
import { profile, stats } from '../data/profile'
import { Button, Eyebrow, GithubIcon, LinkedinIcon } from './ui'

function CodeWindow() {
  const lines = [
    ['const', ' engineer', ' = {'],
    ['  name', ': ', "'Rajeshkumar'", ','],
    ['  role', ': ', "'Sr. Technical Lead'", ','],
    ['  mobile', ': [', "'Kotlin'", ', ', "'Compose'", '],'],
    ['  web', ': [', "'MERN'", ', ', "'Vue.js'", '],'],
    ['  cloud', ': ', "'Azure'", ','],
    ['  experience', ': ', '11', ','],
    ['}'],
  ]
  const color = (tok) =>
    tok === 'const'
      ? 'text-pink-400'
      : tok.startsWith("'")
        ? 'text-emerald-300'
        : /^\d+$/.test(tok)
          ? 'text-amber-300'
          : /^\s+\w+$/.test(tok)
            ? 'text-sky-300'
            : 'text-slate-300'
  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl bg-ink/95 shadow-2xl shadow-black/40 ring-1 ring-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-red-500" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs font-medium text-slate-400">profile.js</span>
      </div>
      <pre className="px-5 py-5 font-mono text-[13px] leading-6 sm:text-sm">
        {lines.map((parts, i) => (
          <div key={i} className={`flex ${i === lines.length - 1 ? 'caret' : ''}`}>
            <span className="mr-4 w-4 select-none text-right text-slate-600">{i + 1}</span>
            <span>
              {parts.map((p, j) => (
                <span key={j} className={color(p)}>{p}</span>
              ))}
            </span>
          </div>
        ))}
      </pre>
    </div>
  )
}

function PhoneMock() {
  return (
    <div className="w-36 rounded-[1.75rem] bg-ink p-1.5 shadow-2xl shadow-black/40 ring-1 ring-white/15 sm:w-40">
      <div className="overflow-hidden rounded-[1.4rem] bg-white">
        <div className="bg-brand-600 px-3 pb-4 pt-5 text-white">
          <p className="text-[9px] font-semibold opacity-80">MAX Transit</p>
          <p className="text-xs font-extrabold">Plan your ride</p>
          <div className="mt-2 rounded-md bg-white/20 px-2 py-1 text-[8px]">Downtown → Airport</div>
        </div>
        <div className="space-y-1.5 p-2.5">
          {['Route 12 · 4 min', 'Route 7 · 11 min', 'Route 3 · 18 min'].map((r, i) => (
            <div key={r} className="flex items-center gap-1.5 rounded-md bg-slate-50 p-1.5">
              <span className={`size-2 rounded-full ${i === 0 ? 'bg-brand-600' : 'bg-slate-300'}`} />
              <span className="text-[8px] font-semibold text-slate-700">{r}</span>
            </div>
          ))}
          <div className="mt-2 rounded-md bg-ink py-1.5 text-center text-[8px] font-bold text-white">
            Tap ticket · Bluetooth
          </div>
        </div>
      </div>
    </div>
  )
}

function HeroVisual() {
  const [hasPhoto, setHasPhoto] = useState(Boolean(profile.photo))
  return (
    <div className="relative h-[440px] sm:h-[520px] lg:h-[600px]">
      {/* red slanted panel */}
      <div className="absolute inset-y-0 -right-[30vw] left-10 skew-x-[-14deg] bg-gradient-to-br from-brand-500 to-brand-700 sm:left-20" />
      {/* outline accent */}
      <div className="absolute -left-2 bottom-10 top-24 w-40 skew-x-[-14deg] rounded-2xl border-2 border-brand-500/60 sm:left-4" />
      {/* subtle grid */}
      <div
        className="absolute inset-y-0 -right-[30vw] left-24 skew-x-[-14deg] opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <p className="absolute right-2 top-10 z-10 rotate-[-8deg] drop-shadow-lg text-right font-script text-3xl leading-8 text-white sm:right-6 sm:text-4xl sm:leading-10">
        Mobile
        <br />
        Web
        <br />
        Cloud
        <svg viewBox="0 0 120 20" className="ml-auto mt-1 h-4 w-24 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M3 15c30-10 70-14 114-8" />
        </svg>
      </p>

      {hasPhoto ? (
        <>
          <div className="absolute bottom-0 left-10 right-24 top-6 sm:left-24 sm:right-36 lg:left-20 lg:right-32">
            <div className="relative h-full overflow-hidden rounded-[2rem] border-[6px] border-white shadow-2xl shadow-black/30">
              <img
                src={profile.photo}
                alt={profile.name}
                onError={() => setHasPhoto(false)}
                className="size-full object-cover object-[50%_18%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </div>
          <div className="absolute -left-2 top-[52%] hidden scale-75 origin-left animate-float sm:block lg:-left-10">
            <CodeWindow />
          </div>
        </>
      ) : (
        <>
          <div className="absolute left-4 top-28 right-16 animate-float sm:left-16 sm:top-32">
            <CodeWindow />
          </div>
          <div className="absolute bottom-16 right-4 hidden animate-float sm:right-10 sm:block" style={{ animationDelay: '1.5s' }}>
            <PhoneMock />
          </div>
        </>
      )}

      <div className={`absolute bottom-6 flex items-center gap-3 rounded-2xl ${hasPhoto ? 'right-4 sm:right-10' : 'left-6 sm:left-14'} bg-white px-4 py-3 shadow-xl shadow-black/10`}>
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-lg font-black text-brand-600">A</span>
        <span>
          <span className="block text-sm font-extrabold">Azure Certified</span>
          <span className="block text-xs text-slate-500">Microsoft Azure</span>
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative z-10 py-10 lg:py-20">
          <Eyebrow className="text-ink">
            Welcome to <span className="text-brand-600">my portfolio</span>
          </Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            Hi, I'm {profile.firstName}.
            <br />
            <span className="text-brand-600">I Build Powerful Mobile & Web Apps</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
            {profile.role} and {profile.tagline} with 11 years of experience shipping
            Android apps and full-stack platforms that help businesses grow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#contact">
              Let's Talk <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Button>
            <Button href="#projects" variant="outline">
              <span className="grid size-5 place-items-center rounded-full bg-brand-600 text-white">
                <LayoutGrid className="size-3" />
              </span>
              View Projects
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-brand-600" /> {profile.location}
            </span>
            <span className="h-4 w-px bg-slate-300" />
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-brand-600" aria-label="LinkedIn">
              <LinkedinIcon className="size-4" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-brand-600" aria-label="GitHub">
              <GithubIcon className="size-4" />
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-y-6 sm:flex sm:divide-x sm:divide-slate-200">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} className="sm:px-7 sm:first:pl-0">
                <dt className="text-2xl font-extrabold text-brand-600">{s.value}</dt>
                <dd className="mt-1 text-sm text-slate-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
