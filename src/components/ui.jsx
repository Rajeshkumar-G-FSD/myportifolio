import { useEffect, useRef } from 'react'
import {
  Bluetooth, Building2, CalendarCheck, Cloud, Code2, Layers, MonitorSmartphone,
  ShieldCheck, Smartphone, Sparkles, Users,
} from 'lucide-react'

const Icons = {
  Bluetooth, Building2, CalendarCheck, Cloud, Code2, Layers, MonitorSmartphone,
  ShieldCheck, Smartphone, Sparkles, Users,
}

export function Icon({ name, ...props }) {
  const Cmp = Icons[name] ?? Sparkles
  return <Cmp {...props} />
}

export function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <p className={`text-xs font-extrabold uppercase tracking-[0.22em] text-brand-600 ${className}`}>
      {children}
    </p>
  )
}

export function SectionHeading({ eyebrow, title, text, center = false, action }) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${center ? 'md:justify-center text-center' : ''}`}>
      <div className={center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
        {text && <p className="mt-3 text-slate-600">{text}</p>}
      </div>
      {action}
    </div>
  )
}

export function IconBadge({ name, className = '' }) {
  return (
    <span className={`inline-grid size-12 place-items-center rounded-full bg-brand-50 text-brand-600 ring-8 ring-brand-50/50 ${className}`}>
      <Icon name={name} className="size-5" strokeWidth={2.2} />
    </span>
  )
}

/** Fades children in when they scroll into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

export function Button({ href, variant = 'primary', children, className = '', ...rest }) {
  const styles = {
    primary:
      'bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 hover:shadow-brand-700/30',
    outline: 'border-2 border-ink/80 text-ink hover:bg-ink hover:text-white',
    light: 'bg-white text-brand-600 hover:bg-brand-50',
  }
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
