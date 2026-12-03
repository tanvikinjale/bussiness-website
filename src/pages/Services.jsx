import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import ProcessSteps from '../components/ProcessSteps'
import { RevealGroup, RevealItem } from '../components/Reveal'
import { Arrow, Button, Pill } from '../components/ui'
import { services } from '../data/services'

function ServiceTile({ service, wide }) {
  return (
    <RevealItem className={wide ? 'md:col-span-2' : ''}>
      <Link
        to={`/services/${service.slug}`}
        className={`group card-lift grid h-full overflow-hidden rounded-3xl bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-charcoal/10 ${
          wide ? 'md:grid-cols-2' : ''
        }`}
      >
        <div className={`overflow-hidden bg-cream ${wide ? 'aspect-[16/10] md:aspect-auto md:min-h-[24rem]' : 'aspect-[16/10]'}`}>
          <img
            src={service.image}
            alt={service.detailTitle}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </div>

        <div className={`flex flex-col p-7 lg:p-9 ${wide ? 'md:justify-center lg:p-12' : ''}`}>
          <h2 className={`font-display font-semibold ${wide ? 'text-2xl lg:text-[2rem]' : 'text-xl lg:text-2xl'}`}>
            {service.detailTitle}
          </h2>
          <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-charcoal/70">{service.body}</p>

          {service.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.slice(0, 4).map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          )}

          <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium">
            View details
            <Arrow />
          </span>
        </div>
      </Link>
    </RevealItem>
  )
}

export default function Services() {
  return (
    <>
      <PageHero
        kicker="What we do"
        title="Wellness and electrical systems, done properly"
        intro="From luxury steam, sauna and hydrotherapy installations to complete electrical contracting — designed, installed and maintained by one team."
      >
        <Button to="/contact">Discuss your project</Button>
      </PageHero>

      <section className="bg-sand pb-24 lg:pb-32">
        <div className="container-page">
          <RevealGroup stagger={0.06} className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {services.map((service, i) => (
              // The lead tile runs full width; the remaining six pair up beneath it.
              <ServiceTile key={service.slug} service={service} wide={i === 0} />
            ))}
          </RevealGroup>
        </div>
      </section>

      <ProcessSteps />
      <CTABand surface="white" />
    </>
  )
}
