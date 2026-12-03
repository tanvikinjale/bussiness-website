import AnimatedIcon from './AnimatedIcon'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import { whyChooseUs } from '../data/whyChooseUs'

/**
 * Dark editorial block: a sticky statement on the left, the six reasons as a
 * ruled two-column list on the right — rather than a 3×2 icon grid.
 */
export default function WhyChooseUs({ className = '' }) {
  return (
    <section className={`bg-charcoal text-white ${className}`}>
      <div className="container-page grid gap-14 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <p className="kicker text-white/55">Why choose us</p>
            <h2 className="display-xl mt-5 text-[2rem] sm:text-4xl lg:text-[2.75rem]">
              Built on craftsmanship, delivered on time
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/60">
              Six reasons clients keep coming back to us for their wellness and electrical
              projects.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
          {whyChooseUs.map((item) => (
            <RevealItem key={item.icon} className="flex gap-5 border-t border-white/12 py-8">
              <AnimatedIcon name={item.icon} className="h-9 w-9 shrink-0 text-cream" />
              <div>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
