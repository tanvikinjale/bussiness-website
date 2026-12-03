import SectionHeading from './SectionHeading'
import { RevealGroup, RevealItem } from './Reveal'

// Taken from the "Every installation includes" line: design, supply,
// installation, commissioning and after-sales maintenance.
const steps = [
  { title: 'Design', text: 'We study the space and plan the system, layout and electrical load.' },
  { title: 'Supply', text: 'Generators, heaters, pumps, panels and finishes sourced to spec.' },
  { title: 'Install', text: 'Our own team handles the build, wiring and waterproofing.' },
  { title: 'Commission', text: 'Every system is tested, tuned and handed over ready to use.' },
  { title: 'Maintain', text: 'After-sales support and annual contracts keep it running.' },
]

/** One team, five stages: a horizontal timeline on desktop, a vertical one on mobile. */
export default function ProcessSteps({ className = '' }) {
  return (
    <section className={`container-page py-24 lg:py-32 ${className}`}>
      <SectionHeading
        kicker="How we work"
        title="One team from first drawing to annual service"
        intro="No hand-offs between contractors. The people who design your system are the ones who install it and come back to maintain it."
        layout="split"
      />

      <RevealGroup as="ol" className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-5 lg:gap-8">
        {/* Connecting line behind the step markers. */}
        <span
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-5 w-px bg-bone lg:top-5 lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full"
        />
        {steps.map((step, i) => (
          <RevealItem as="li" key={step.title} className="relative flex gap-5 lg:block">
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal/15 bg-white font-display text-sm font-semibold">
              {i + 1}
            </span>
            <div className="lg:mt-7 lg:pr-4">
              <h3 className="font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{step.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
