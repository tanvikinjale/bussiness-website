import PageHero from '../components/PageHero'
import WhyChooseUs from '../components/WhyChooseUs'
import CTABand from '../components/CTABand'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import { company } from '../data/company'
import { gallery } from '../data/gallery'

const photos = ['steam-4', 'sauna-4'].map((id) => gallery.find((item) => item.id === id))

export default function About() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="Wellness and electrical specialists, under one roof"
        intro={company.about[0]}
        image="/images/service-jacuzzi.webp"
        imageAlt="Jacuzzi installation by YASH Electricals & Spa Systems"
      />

      <section className="container-page py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="kicker">Our approach</p>
            <h2 className="display-xl mt-5 text-[2rem] sm:text-4xl lg:text-[2.75rem]">
              Reliable workmanship, start to finish
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/70 lg:text-[1.0625rem]">
              {company.about[1]}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bone bg-bone">
              <div className="bg-white p-6">
                <dt className="text-xs font-medium tracking-[0.14em] text-charcoal/50 uppercase">Sectors</dt>
                <dd className="mt-3 space-y-1 text-sm text-charcoal/85">
                  {company.sectors.map((s) => (
                    <span key={s} className="block">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="bg-white p-6">
                <dt className="text-xs font-medium tracking-[0.14em] text-charcoal/50 uppercase">Based in</dt>
                <dd className="mt-3 text-sm text-charcoal/85">{company.address}</dd>
              </div>
            </dl>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4">
              {photos.map((item, i) => (
                <Reveal key={item.id} delay={0.08 * i} className={`overflow-hidden rounded-3xl bg-cream ${i === 1 ? 'mt-16' : ''}`}>
                  <img src={item.thumb} alt={item.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14">
              <p className="kicker">What we do</p>
              <RevealGroup as="ul" stagger={0.04} className="mt-6 flex flex-wrap gap-2">
                {company.disciplines.map((d) => (
                  <RevealItem
                    as="li"
                    key={d}
                    className="rounded-full bg-sand px-4 py-2 text-sm font-medium text-charcoal/85"
                  >
                    {d}
                  </RevealItem>
                ))}
              </RevealGroup>
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Slide 16 — "Our Promise", set as a pull quote. */}
      <section className="bg-sand">
        <div className="container-page py-24 lg:py-32">
          <Reveal as="figure" className="mx-auto max-w-4xl">
            <svg viewBox="0 0 32 24" className="h-8 w-10 text-gold" aria-hidden="true">
              <path
                d="M0 24V14C0 6 4 1.5 12 0l1.5 3C9 4.5 7 7.5 7 11h5v13H0zm19 0V14c0-8 4-12.5 12-14l1 3c-4.5 1.5-6.5 4.5-6.5 8H31v13H19z"
                fill="currentColor"
              />
            </svg>
            <blockquote className="display-xl mt-8 text-2xl leading-snug sm:text-3xl lg:text-[2.5rem] lg:leading-[1.2]">
              {company.promise[0]}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-sm text-charcoal/65">
              <span className="h-px w-10 bg-charcoal/30" />
              {company.promise[1]}
            </figcaption>
          </Reveal>
        </div>
      </section>

      <CTABand surface="white" />
    </>
  )
}
