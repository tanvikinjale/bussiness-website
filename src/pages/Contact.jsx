import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Arrow } from '../components/ui'
import { company } from '../data/company'
import { services } from '../data/services'

const channels = [
  {
    label: 'Call',
    value: company.phoneDisplay,
    href: company.tel,
    icon: (
      <path
        d="M4 3h3l1.5 4-2 1.5a10 10 0 005 5L13 11.5 17 13v3a1 1 0 01-1.1 1A14 14 0 013 4.1 1 1 0 014 3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: 'WhatsApp',
    value: 'Share photos or drawings',
    href: company.whatsapp,
    icon: (
      <path
        d="M10 3a7 7 0 00-6 10.6L3 17l3.5-1a7 7 0 103.5-13z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: 'Email',
    value: company.email,
    href: company.mailto,
    icon: (
      <>
        <rect x="3" y="5" width="14" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3.5 6l6.5 5 6.5-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </>
    ),
  },
  {
    label: 'Office',
    value: company.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`,
    icon: (
      <>
        <path d="M10 17s-5.5-5-5.5-9a5.5 5.5 0 0111 0c0 4-5.5 9-5.5 9z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="10" cy="8" r="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </>
    ),
  },
]

const field =
  'mt-2 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3.5 text-[0.9375rem] text-charcoal placeholder:text-charcoal/35 transition-colors focus:border-charcoal focus:outline-none focus-visible:outline-none'
const label = 'text-sm font-medium text-charcoal/80'

/**
 * There is no backend, so the form composes the enquiry and hands it to
 * WhatsApp (or email). The reader still gets a structured form to fill in.
 */
function EnquiryForm() {
  const [params] = useSearchParams()
  const preset = services.find((s) => s.slug === params.get('service'))?.title ?? ''
  const [form, setForm] = useState({ name: '', phone: '', service: preset, message: '' })
  const [touched, setTouched] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const valid = form.name.trim() && form.phone.trim()

  const compose = () =>
    [
      `Hello ${company.name},`,
      `I'm ${form.name.trim()} (${form.phone.trim()}).`,
      form.service && `I'd like to enquire about: ${form.service}.`,
      form.message.trim(),
    ]
      .filter(Boolean)
      .join('\n')

  const send = (via) => {
    setTouched(true)
    if (!valid) return
    const text = encodeURIComponent(compose())
    const url =
      via === 'email'
        ? `mailto:${company.email}?subject=${encodeURIComponent(`Enquiry — ${form.service || 'New project'}`)}&body=${text}`
        : `https://wa.me/91${company.phone}?text=${text}`
    window.open(url, via === 'email' ? '_self' : '_blank', 'noopener')
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        send('whatsapp')
      }}
      className="card-lift rounded-3xl bg-white p-7 sm:p-10"
    >
      <h2 className="font-display text-2xl font-semibold">Tell us about your project</h2>
      <p className="mt-2 text-sm text-charcoal/60">A few details help us recommend the right system.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Your name *</span>
          <input
            className={`${field} ${touched && !form.name.trim() ? 'border-red-400' : ''}`}
            value={form.name}
            onChange={set('name')}
            autoComplete="name"
            placeholder="Full name"
            aria-invalid={touched && !form.name.trim()}
          />
        </label>
        <label className="block">
          <span className={label}>Phone *</span>
          <input
            className={`${field} ${touched && !form.phone.trim() ? 'border-red-400' : ''}`}
            value={form.phone}
            onChange={set('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Mobile number"
            aria-invalid={touched && !form.phone.trim()}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Service</span>
          <select className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M4 6l4 4 4-4%22 fill=%22none%22 stroke=%22%232c2926%22 stroke-width=%221.5%22/></svg>')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`} value={form.service} onChange={set('service')}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Project details</span>
          <textarea
            className={`${field} min-h-32 resize-y`}
            value={form.message}
            onChange={set('message')}
            placeholder="Location, size of the space, timeline…"
          />
        </label>
      </div>

      {touched && !valid && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          Please add your name and phone number so we can get back to you.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-ink"
        >
          Send via WhatsApp
          <Arrow />
        </button>
        <button
          type="button"
          onClick={() => send('email')}
          className="inline-flex items-center justify-center rounded-full px-5 py-4 text-sm font-medium text-charcoal/70 transition-colors hover:text-charcoal"
        >
          or send by email
        </button>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero
        kicker="Get in touch"
        title="Let's talk about your project"
        intro="Steam, sauna, jacuzzi, pool, chilled shower or a complete electrical fit-out — tell us what you need and we will take it from there."
      />

      <section className="bg-sand pb-24 lg:pb-32">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <EnquiryForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center gap-5 py-6"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-charcoal transition-colors duration-300 group-hover:bg-charcoal group-hover:text-white">
                      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                        {c.icon}
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium tracking-[0.14em] text-charcoal/50 uppercase">
                        {c.label}
                      </span>
                      <span className="mt-1 block font-display text-lg font-semibold break-words">{c.value}</span>
                    </span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-3xl bg-charcoal p-7 text-white">
              <p className="font-display text-lg font-semibold">Who we work with</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Projects delivered across {company.sectors.join(', ').toLowerCase()} spaces.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
