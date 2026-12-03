import Reveal from './Reveal'
import { Button } from './ui'
import { company } from '../data/company'

/**
 * Closing call-to-action, drawn as an inset rounded panel so it never merges
 * with the charcoal footer below it. `surface` is the page colour around it.
 */
export default function CTABand({
  eyebrow = 'Get in touch',
  title = 'Planning a spa, pool or electrical project?',
  text = 'Tell us what you have in mind and we will take it from design through installation and maintenance.',
  surface = 'white',
}) {
  return (
    <section className={surface === 'sand' ? 'bg-sand' : 'bg-white'}>
      <div className="container-page py-16 lg:py-24">
        <Reveal className="relative overflow-hidden rounded-3xl bg-charcoal text-white">
          <img
            src="/images/hero.webp"
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-r from-charcoal via-charcoal/90 to-charcoal/40" />

          <div className="relative grid gap-10 px-7 py-14 sm:px-12 lg:grid-cols-12 lg:items-end lg:px-16 lg:py-20">
            <div className="lg:col-span-7">
              <p className="kicker text-cream/70">{eyebrow}</p>
              <h2 className="display-xl mt-5 text-[2rem] sm:text-4xl lg:text-[2.75rem]">{title}</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">{text}</p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Button to="/contact" variant="cream">
                Get a quote
              </Button>
              <Button href={company.tel} variant="ghostOnDark">
                Call {company.phoneDisplay}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
