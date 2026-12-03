import { Link } from 'react-router-dom'

/**
 * Small tag. `tone="cream"` is the filled chip from the deck; the default is a
 * quieter outline so tags support the copy instead of competing with it.
 */
export function Pill({ children, tone = 'outline', className = '' }) {
  const tones = {
    outline: 'border border-charcoal/15 text-charcoal/75',
    cream: 'bg-cream text-charcoal',
    dark: 'border border-white/20 text-white/75',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-300'

const variants = {
  solid: 'bg-charcoal text-white hover:bg-ink hover:shadow-lg hover:shadow-charcoal/20',
  outline: 'border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal/5',
  cream: 'bg-cream text-charcoal hover:bg-white',
  white: 'bg-white text-charcoal hover:bg-cream',
  ghostOnDark: 'border border-white/25 text-white hover:border-white hover:bg-white/10',
}

/**
 * One button that renders as a router <Link>, an <a> for external/tel/mailto
 * targets, or a plain <button>, depending on the props it gets.
 */
export function Button({ to, href, variant = 'solid', className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
        <Arrow />
      </Link>
    )
  }

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...rest}
      >
        {children}
        <Arrow />
      </a>
    )
  }

  return (
    <button type="button" className={cls} {...rest}>
      {children}
      <Arrow />
    </button>
  )
}

export function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M2 8h11M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Full-width rule matching the hairline dividers in the deck. */
export function Rule({ className = '' }) {
  return <div className={`h-px w-full bg-bone ${className}`} />
}
