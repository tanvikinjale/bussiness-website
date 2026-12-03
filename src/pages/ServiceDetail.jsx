import { Link, Navigate, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import ServiceCard from '../components/ServiceCard'
import SectionHeading from '../components/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import { Arrow, Button, Pill } from '../components/ui'
import { company } from '../data/company'
import { services, getService } from '../data/services'

const included = ['Design', 'Supply', 'Installation', 'Commissioning', 'After-sales maintenance']

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  if (!service) return <Navigate to="/services" replace />

  const index = services.findIndex((s) => s.slug === slug)
  // The next three services, wrapping around, as onward reading.
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length])
  const next = related[0]

  return (
    <>
      <PageHero
        kicker="Service"
        title={service.detailTitle}
        intro={service.body}
        breadcrumb={{ to: '/services', label: 'Services' }}
        image={service.image}
        imageAlt={service.detailTitle}
      />

      <section className="container-page py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {service.tags.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-semibold">Where we install it</h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Pill key={tag} tone="cream">
                      {tag}
                    </Pill>
                  ))}
                </div>
              </Reveal>
            )}

            {service.groups.map((group, gi) => (
              <div key={group.title ?? gi} className={gi === 0 && !service.tags.length ? '' : 'mt-14'}>
                <Reveal as="h2" className="font-display text-2xl font-semibold">
                  {group.title ?? 'What is included'}
                </Reveal>

                <RevealGroup as="ul" stagger={0.05} className="mt-6 grid gap-3 sm:grid-cols-2">
                  {group.items.map((point) => (
                    <RevealItem
                      as="li"
                      key={point}
                      className="flex items-start gap-3 rounded-2xl bg-sand px-5 py-4 text-[0.9375rem] text-charcoal/85"
                    >
                      <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" aria-hidden="true">
                        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {point}
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            ))}

            <Reveal className="mt-14">
              <h2 className="font-display text-2xl font-semibold">Every installation includes</h2>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-charcoal/70">
                Handled by the same team from start to finish — no hand-offs between contractors.
              </p>
              <ol className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                {included.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="rounded-full border border-charcoal/15 px-3.5 py-1.5 font-medium">
                      {step}
                    </span>
                    {i < included.length - 1 && <span className="text-charcoal/30" aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Link
              to={`/services/${next.slug}`}
              className="group mt-16 flex items-center justify-between gap-6 border-t border-bone pt-8"
            >
              <span>
                <span className="kicker">Next service</span>
                <span className="mt-2 block font-display text-xl font-semibold transition-colors group-hover:text-charcoal/70">
                  {next.title}
                </span>
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-charcoal/15 transition-colors group-hover:bg-charcoal group-hover:text-white">
                <Arrow />
              </span>
            </Link>
          </div>

          {/* Sticky enquiry card keeps the next step in reach while reading. */}
          <aside className="lg:col-span-5">
            <Reveal delay={0.1} className="rounded-3xl bg-charcoal p-8 text-white lg:sticky lg:top-28 lg:p-10">
              <p className="kicker text-cream/70">Start a project</p>
              <p className="mt-4 font-display text-2xl font-semibold">
                Get a quote for {service.title.toLowerCase()}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Share your space, size and timeline. Photos or drawings on WhatsApp help us respond
                faster.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button to={`/contact?service=${service.slug}`} variant="cream" className="w-full">
                  Request a quote
                </Button>
                <Button href={company.whatsapp} variant="ghostOnDark" className="w-full">
                  WhatsApp us
                </Button>
              </div>
              <a
                href={company.tel}
                className="mt-6 block border-t border-white/10 pt-6 text-center text-sm text-white/60 transition-colors hover:text-white"
              >
                Or call <span className="font-medium text-white">{company.phoneDisplay}</span>
              </a>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="bg-sand py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading kicker="Explore more" title="Related services" />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </RevealGroup>
        </div>
      </section>

      <CTABand surface="white" />
    </>
  )
}
