import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import Reveal, { RevealGroup, RevealItem, EASE } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import ProcessSteps from '../components/ProcessSteps'
import WhyChooseUs from '../components/WhyChooseUs'
import CTABand from '../components/CTABand'
import { Arrow, Button } from '../components/ui'
import { company } from '../data/company'
import { services } from '../data/services'
import { gallery } from '../data/gallery'

/** Heading line that slides up from behind a mask. */
function MaskedLine({ children, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: reduce ? 0 : '108%' }}
        animate={{ y: 0 }}
        transition={{ duration: reduce ? 0 : 0.95, delay: reduce ? 0 : delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%'])

  return (
    // -mt-20 pulls the section up under the fixed header, which sits transparent
    // over the photograph until the first scroll.
    <section
      ref={ref}
      className="relative -mt-20 flex min-h-[40rem] flex-col justify-end overflow-hidden bg-charcoal lg:min-h-[min(100svh,58rem)]"
    >
      <motion.img
        src="/images/hero.webp"
        alt="Luxury spa and pool interior installed by YASH Electricals & Spa Systems"
        className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
        style={{ y: imageY }}
        initial={{ scale: reduce ? 1 : 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/50 to-charcoal/10" />
      <div className="absolute inset-0 bg-linear-to-r from-charcoal/70 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-charcoal/60 to-transparent" />

      <div className="relative container-page pt-36 pb-14 lg:pb-20">
        <motion.p
          className="kicker text-cream/75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: reduce ? 0 : 0.3 }}
        >
          {company.name} · Mumbai
        </motion.p>

        <h1 className="display-xl mt-6 max-w-4xl text-[2.6rem] text-white sm:text-6xl lg:text-[4.5rem]">
          <MaskedLine delay={0.4}>Steam, sauna, pools</MaskedLine>{' '}
          <MaskedLine delay={0.5}>
            <span className="text-cream">and the power behind them.</span>
          </MaskedLine>
        </h1>

        <motion.div
          className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: reduce ? 0 : 0.8, ease: EASE }}
        >
          <div className="max-w-xl">
            <p className="text-base leading-relaxed text-white/75 lg:text-lg">
              Complete electrical contracting and luxury wellness solutions — designed, installed
              and maintained end to end by one team.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/contact" variant="cream">
                Get a quote
              </Button>
              <Button to="/services" variant="ghostOnDark">
                Explore services
              </Button>
            </div>
          </div>

          {/* Quick facts drawn from the company profile, not invented metrics. */}
          <dl className="grid grid-cols-3 gap-6 border-t border-white/15 pt-6 text-white lg:w-[26rem] lg:gap-8">
            {[
              ['7', 'Service lines'],
              ['4', 'Sectors served'],
              ['1', 'Team, start to finish'],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-semibold lg:text-4xl">{n}</dd>
                <dd className="mt-1 text-xs leading-snug text-white/55">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}

/** Scrolling ticker of the disciplines — replaces the static bullet strip. */
function DisciplineMarquee() {
  const reduce = useReducedMotion()
  const items = [...company.disciplines, ...company.disciplines]

  return (
    <div className="overflow-hidden border-b border-bone bg-white py-5" aria-label="Disciplines">
      <motion.ul
        className="flex w-max gap-10 pr-10"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
      >
        {items.map((d, i) => (
          <li
            key={`${d}-${i}`}
            aria-hidden={i >= company.disciplines.length}
            className="flex items-center gap-10 font-display text-lg whitespace-nowrap text-charcoal/70 lg:text-xl"
          >
            {d}
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          </li>
        ))}
      </motion.ul>
    </div>
  )
}

function AboutTeaser() {
  const [a, b] = ['sauna-1', 'steam-4'].map((id) => gallery.find((g) => g.id === id))

  return (
    <section className="container-page py-24 lg:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        {/* Overlapping photo pair gives the section depth instead of a flat text slide. */}
        <Reveal className="relative order-2 lg:order-1 lg:col-span-5">
          <div className="overflow-hidden rounded-3xl">
            <img src={a.thumb} alt={a.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -right-4 -bottom-10 w-1/2 overflow-hidden rounded-2xl border-[6px] border-white shadow-xl shadow-charcoal/15 sm:-right-8">
            <img src={b.thumb} alt={b.alt} loading="lazy" className="aspect-square w-full object-cover" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-7">
          <p className="kicker">About us</p>
          <h2 className="display-xl mt-5 text-[2rem] sm:text-4xl lg:text-[2.75rem]">
            One trusted partner for wellness and electrical work
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/70 lg:text-[1.0625rem]">
            {company.about[0]}
          </p>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">{company.about[1]}</p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-charcoal/80">
            {company.sectors.map((sector) => (
              <li key={sector} className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-gold" aria-hidden="true">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {sector}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button to="/about" variant="outline">
              More about us
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ServicesGrid() {
  // Bento: the two flagship wellness services lead as large photo tiles.
  const [first, second, ...rest] = services

  return (
    <section className="bg-sand py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          kicker="What we do"
          title="Seven services under one roof"
          intro="From luxury wellness installations to full-spectrum electrical contracting — each one designed, built and serviced by our own team."
          layout="split"
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          <ServiceCard service={first} feature className="sm:col-span-2 lg:row-span-2 lg:col-span-2" />
          <ServiceCard service={second} feature className="lg:row-span-2" />
          {rest.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}

          <RevealItem className="flex flex-col justify-between rounded-3xl border border-charcoal/10 p-7 sm:col-span-2 lg:col-span-1 lg:p-8">
            <div>
              <p className="font-display text-xl font-semibold">Not sure which system fits your space?</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                Tell us about the project and we will recommend the right setup.
              </p>
            </div>
            <div className="mt-8">
              <Button to="/contact">Ask an expert</Button>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}

function WorkStrip() {
  const preview = gallery.slice(0, 5)
  // Asymmetric spans so the grid reads as a portfolio, not a contact sheet.
  const spans = [
    'col-span-2 row-span-2',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
  ]

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          kicker="Our work"
          title="Recent installations"
          intro="Steam and sauna rooms we have delivered for homes, hotels and wellness spaces."
          layout="split"
          action={
            <Link to="/gallery" className="group inline-flex items-center gap-2 text-sm font-medium">
              View the full gallery
              <Arrow />
            </Link>
          }
        />

        <RevealGroup className="mt-14 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:mt-16 lg:grid-cols-4 lg:gap-4">
          {preview.map((item, i) => (
            <RevealItem key={item.id} className={`group overflow-hidden rounded-2xl bg-cream ${spans[i]}`}>
              <Link to="/gallery" aria-label={`${item.category} — view gallery`} className="relative block h-full">
                <img
                  src={item.thumb}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-charcoal opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  {item.category}
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <DisciplineMarquee />
      <AboutTeaser />
      <ServicesGrid />
      <ProcessSteps />
      <WhyChooseUs />
      <WorkStrip />
      <CTABand surface="sand" />
    </>
  )
}
