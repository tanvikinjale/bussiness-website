import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { EASE } from './Reveal'
import { Arrow } from './ui'

/**
 * Photo-led service tile. `feature` renders the copy over the photograph and
 * is meant to span more of the grid; the default puts the photo on top.
 * Must sit inside a RevealGroup (uses its hidden/show variants).
 */
export default function ServiceCard({ service, feature = false, className = '' }) {
  const reduce = useReducedMotion()

  const variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, ease: EASE } },
  }

  if (feature) {
    return (
      <motion.div variants={variants} className={className}>
        <Link
          to={`/services/${service.slug}`}
          className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-charcoal p-7 text-white lg:p-9"
        >
          <img
            src={service.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-charcoal/35 to-charcoal/0" />

          <div className="relative">
            <h3 className="font-display text-2xl font-semibold lg:text-[1.75rem]">{service.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">{service.short}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cream">
              Explore
              <Arrow />
            </span>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div variants={variants} className={className}>
      <Link
        to={`/services/${service.slug}`}
        className="group card-lift flex h-full flex-col overflow-hidden rounded-3xl bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-charcoal/10"
      >
        <div className="aspect-[16/10] overflow-hidden bg-cream">
          <img
            src={service.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6 lg:p-7">
          <h3 className="font-display text-lg font-semibold">{service.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/65">{service.short}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-charcoal">
            Learn more
            <Arrow />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
