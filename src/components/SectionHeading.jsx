import Reveal from './Reveal'

/**
 * Kicker + title (+ optional intro). `layout="split"` puts the intro beside the
 * title on large screens, which breaks the stacked title-slide look.
 * The whole block reveals as one unit rather than line by line.
 */
export default function SectionHeading({
  kicker,
  title,
  intro,
  align = 'left',
  layout = 'stack',
  tone = 'light',
  action,
  className = '',
}) {
  const centered = align === 'center'
  const split = layout === 'split'
  const dark = tone === 'dark'

  return (
    <Reveal
      className={`${
        split
          ? 'grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12'
          : centered
            ? 'mx-auto max-w-2xl text-center'
            : 'max-w-2xl'
      } ${className}`}
    >
      <div className={split ? 'lg:col-span-7' : ''}>
        {kicker && <p className={`kicker mb-5 ${dark ? 'text-white/55' : ''}`}>{kicker}</p>}
        <h2 className="display-xl text-[2rem] leading-[1.08] sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      </div>

      {(intro || action) && (
        <div className={split ? 'lg:col-span-5 lg:pb-1' : 'mt-5'}>
          {intro && (
            <p
              className={`text-base leading-relaxed lg:text-[1.0625rem] ${
                dark ? 'text-white/65' : 'text-charcoal/70'
              }`}
            >
              {intro}
            </p>
          )}
          {action && <div className={intro ? 'mt-6' : ''}>{action}</div>}
        </div>
      )}
    </Reveal>
  )
}
