import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { EASE } from './Reveal'

/**
 * Masthead for inner pages. Sits on the warm sand surface; when given an
 * `image` the photo straddles the hero and the section below it, so the page
 * flows into its content instead of ending on a title card.
 */
export default function PageHero({ kicker, title, intro, breadcrumb, image, imageAlt = '', children }) {
  const reduce = useReducedMotion()
  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: EASE },
  })

  return (
    <section
      className={
        image
          ? 'bg-[linear-gradient(to_bottom,var(--color-sand)_0,var(--color-sand)_62%,#fff_62%)]'
          : 'bg-sand'
      }
    >
      <div className={`container-page pt-14 lg:pt-20 ${image ? 'pb-0' : 'pb-16 lg:pb-24'}`}>
        {breadcrumb && (
          <motion.nav {...fade(0)} className="mb-10 flex items-center gap-2 text-xs text-charcoal/55" aria-label="Breadcrumb">
            <Link to={breadcrumb.to} className="transition-colors hover:text-charcoal">
              {breadcrumb.label}
            </Link>
            <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
              <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-charcoal/80" aria-current="page">
              {title}
            </span>
          </motion.nav>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            {kicker && (
              <motion.p {...fade(0)} className="kicker">
                {kicker}
              </motion.p>
            )}
            <motion.h1
              {...fade(0.05)}
              className="display-xl mt-5 text-[2.5rem] sm:text-5xl lg:text-[3.75rem]"
            >
              {title}
            </motion.h1>
          </div>

          {(intro || children) && (
            <motion.div {...fade(0.15)} className="lg:col-span-5 lg:pb-2">
              {intro && <p className="text-base leading-relaxed text-charcoal/70 lg:text-[1.0625rem]">{intro}</p>}
              {children && <div className={intro ? 'mt-7' : ''}>{children}</div>}
            </motion.div>
          )}
        </div>

        {image && (
          <motion.div
            className="mt-12 overflow-hidden rounded-3xl bg-charcoal lg:mt-16"
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.2, ease: EASE }}
          >
            <img
              src={image}
              alt={imageAlt}
              className="h-[18rem] w-full object-cover sm:h-[24rem] lg:h-[30rem]"
            />
          </motion.div>
        )}
      </div>
    </section>
  )
}
