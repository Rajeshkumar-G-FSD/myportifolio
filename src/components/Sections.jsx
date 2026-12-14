import { ArrowRight, ArrowUpRight, Award, Briefcase, GraduationCap, Languages, Play } from 'lucide-react'
import {
  certificates,
  education,
  experience,
  features,
  languages,
  profile,
  projects,
  services,
  skills,
  stats,
} from '../data/profile'
import { Button, Eyebrow, Icon, IconBadge, Reveal, SectionHeading } from './ui'

/* ---------------- Why work with me ---------------- */
export function Features() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="My Strengths"
          title="Why Work With Me?"
          text="I combine engineering depth, leadership and a product mindset to deliver solutions that make a real impact."
        />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} className="group lg:px-8 lg:first:pl-0">
              <IconBadge name={f.icon} className="transition group-hover:bg-brand-600 group-hover:text-white" />
              <h3 className="mt-5 font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- About ---------------- */
const statIcons = ['CalendarCheck', 'Smartphone', 'Users', 'Building2']

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr_0.8fr]">
        <Reveal>
          <Eyebrow>About Me</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            I Build Digital Experiences That Matter
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">{profile.summary}</p>
          <p className="mt-4 leading-relaxed text-slate-600">{profile.about}</p>
          <Button href="#experience" className="mt-8">
            My Journey <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Button>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-sm">
          <p className="absolute -left-4 top-1/2 hidden -translate-x-full -rotate-6 font-script text-2xl text-brand-600 xl:block">
            My Story
            <svg viewBox="0 0 60 40" className="ml-6 mt-1 h-8 w-14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M4 4c4 20 22 30 50 28M46 24l8 8-10 4" />
            </svg>
          </p>
          <div className="rotate-2 rounded-3xl bg-white p-3 shadow-2xl shadow-black/10 transition hover:rotate-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-ink via-slate-800 to-brand-700">
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center text-white">
                  <p className="text-7xl font-black italic tracking-tighter">{profile.initials}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Since 2012</p>
                </div>
              </div>
              {profile.photo && (
                <img
                  src={profile.photo}
                  alt=""
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                  className="absolute inset-0 size-full object-cover object-[50%_12%]"
                />
              )}
              <span className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-white text-brand-600 shadow-lg">
                <Play className="size-5 fill-current" />
              </span>
              <div className="absolute left-4 top-4 flex gap-1.5">
                <span className="size-2.5 rounded-full bg-white/40" />
                <span className="size-2.5 rounded-full bg-white/40" />
                <span className="size-2.5 rounded-full bg-white/40" />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={240} as="dl" className="grid grid-cols-2 gap-6 lg:grid-cols-1">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center gap-4">
              <IconBadge name={statIcons[i]} className="size-11 bg-white ring-white/60" />
              <div>
                <dt className="text-xl font-extrabold">{s.value}</dt>
                <dd className="text-sm text-slate-500">{s.label}</dd>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Services + Skills ---------------- */
export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="What I Do Best"
          text="End-to-end engineering across mobile, web and cloud to help your product stand out and grow."
          action={
            <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:gap-2.5 transition-all">
              Start a Project <ArrowRight className="size-4" />
            </a>
          }
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 80}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl hover:shadow-brand-600/10"
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-600 transition duration-300 group-hover:scale-x-100" />
              <span className="inline-grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon name={s.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 rounded-3xl bg-ink px-6 py-8 sm:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
            <p className="shrink-0 text-sm font-extrabold uppercase tracking-[0.2em] text-brand-500">Tech Stack</p>
            <ul className="flex flex-wrap gap-2.5">
              {skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-white/85 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Projects ---------------- */
function ProjectArt({ theme, title }) {
  if (theme === 'mobile') {
    return (
      <div className="relative h-full bg-gradient-to-br from-brand-600 to-brand-700">
        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-6 gap-3 transition duration-500 group-hover:translate-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-20 rounded-2xl bg-ink p-1 shadow-xl ${i === 1 ? '-translate-y-4' : 'opacity-80'}`}
            >
              <div className="h-36 rounded-xl bg-white p-2">
                <div className={`h-8 rounded-md ${i === 1 ? 'bg-brand-600' : 'bg-slate-200'}`} />
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-3/4 rounded bg-slate-200" />
                  <div className="h-1.5 w-1/2 rounded bg-slate-200" />
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1">
                  <div className="h-8 rounded bg-slate-100" />
                  <div className="h-8 rounded bg-slate-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
  if (theme === 'dashboard') {
    const bars = [40, 65, 50, 80, 60, 92, 70]
    return (
      <div className="relative h-full bg-gradient-to-br from-slate-900 to-ink p-5">
        <div className="h-full translate-y-3 rounded-xl bg-white p-3 shadow-2xl transition duration-500 group-hover:translate-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold">{title}</span>
            <span className="h-2 w-10 rounded-full bg-brand-600" />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md bg-slate-50 p-1.5">
                <div className="h-1 w-6 rounded bg-slate-300" />
                <div className={`mt-1 h-2 w-8 rounded ${i === 0 ? 'bg-brand-600' : 'bg-slate-700'}`} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex h-14 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className={`flex-1 rounded-t ${i === 5 ? 'bg-brand-600' : 'bg-slate-200'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="relative h-full bg-gradient-to-br from-ink via-slate-800 to-brand-700 p-5">
      <div className="h-full translate-y-3 overflow-hidden rounded-xl bg-white shadow-2xl transition duration-500 group-hover:translate-y-1">
        <div className="flex gap-1 bg-slate-100 px-2 py-1.5">
          <span className="size-1.5 rounded-full bg-red-400" />
          <span className="size-1.5 rounded-full bg-amber-400" />
          <span className="size-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex gap-2 p-3">
          <div className="flex-1">
            <div className="h-2 w-3/4 rounded bg-ink" />
            <div className="mt-1 h-2 w-1/2 rounded bg-brand-600" />
            <div className="mt-2 h-1 w-full rounded bg-slate-200" />
            <div className="mt-1 h-1 w-5/6 rounded bg-slate-200" />
            <div className="mt-2 h-3 w-12 rounded-full bg-brand-600" />
          </div>
          <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-brand-100 to-brand-200" />
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="My Work"
          title="Some Of My Latest Projects"
          text="A look at products I've built and led — from multi-tenant SaaS to Bluetooth-validated transit tickets."
          action={
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:gap-2.5 transition-all">
              View GitHub <ArrowRight className="size-4" />
            </a>
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal
              key={p.title + p.type}
              delay={(i % 3) * 90}
              as="article"
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10"
            >
              <div className="h-48 overflow-hidden">
                <ProjectArt theme={p.theme} title={p.title} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">{p.type}</span>
                  <span className="text-xs font-medium text-slate-400">{p.period}</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold">{p.title}</h3>
                <p className="text-sm font-semibold text-slate-500">{p.category}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.text}</p>
                <span className="mt-5 inline-grid size-9 place-items-center self-end rounded-full bg-slate-100 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Experience, education, certificates ---------------- */
export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading eyebrow="Career" title="Professional Experience" />
          <ol className="relative mt-10 border-l-2 border-slate-200 pl-8">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.company} delay={i * 60} className="relative pb-8 last:pb-0">
                <span
                  className={`absolute -left-[41px] top-1 grid size-5 place-items-center rounded-full ring-4 ring-white ${
                    i === 0 ? 'bg-brand-600' : 'bg-slate-300'
                  }`}
                >
                  <span className="size-1.5 rounded-full bg-white" />
                </span>
                <div className="rounded-2xl border border-slate-200 p-5 transition hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold">{e.role}</h3>
                      <p className="text-sm font-semibold text-brand-600">{e.company}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{e.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{e.location}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="space-y-6 lg:pt-24">
          <Reveal className="rounded-3xl bg-ink p-7 text-white">
            <div className="flex items-center gap-3">
              <Award className="size-6 text-brand-500" />
              <h3 className="text-lg font-extrabold">Certifications</h3>
            </div>
            <ul className="mt-5 space-y-4">
              {certificates.map((c) => (
                <li key={c.title} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="font-bold">{c.title}</p>
                  <p className="mt-1 text-sm text-white/60">{c.issuer}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="rounded-3xl border border-slate-200 p-7">
            <div className="flex items-center gap-3">
              <GraduationCap className="size-6 text-brand-600" />
              <h3 className="text-lg font-extrabold">Education</h3>
            </div>
            <p className="mt-4 font-bold">{education.degree}</p>
            <p className="text-sm text-slate-600">{education.school}</p>
            <p className="mt-2 text-xs font-semibold text-slate-400">
              {education.period} · {education.location}
            </p>
          </Reveal>

          <Reveal delay={200} className="rounded-3xl border border-slate-200 p-7">
            <div className="flex items-center gap-3">
              <Languages className="size-6 text-brand-600" />
              <h3 className="text-lg font-extrabold">Languages</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{l.name}</span>
                  <span className="flex gap-1.5" aria-label={`${l.level} of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span key={n} className={`h-1.5 w-6 rounded-full ${n <= l.level ? 'bg-brand-600' : 'bg-slate-200'}`} />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- CTA band ---------------- */
export function CtaBand() {
  return (
    <section className="px-5 sm:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 px-8 py-12 text-white sm:px-14">
        <div className="absolute -right-16 -top-24 size-72 rounded-full border-[40px] border-white/10" />
        <div className="absolute -bottom-20 right-40 size-40 rounded-full bg-white/10" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-script text-3xl">Better · Faster · Smarter</p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Have a product idea? Let's build it together.</h2>
          </div>
          <Button href="#contact" variant="light" className="shrink-0">
            <Briefcase className="size-4" /> Hire Me
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
