import { motion, useReducedMotion } from 'framer-motion'

const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#about', label: 'О нас' },
  { href: '#book', label: 'Запись' },
]

export function Header() {
  const reduce = useReducedMotion()

  return (
    <motion.header
      className="sticky top-0 z-50 h-14 border-b border-mist-gray bg-pure-white/95 backdrop-blur-sm md:h-16"
      initial={reduce ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="shell flex h-full items-center justify-between gap-3">
        <a
          href="#top"
          className="font-display shrink-0 text-[18px] font-semibold tracking-[0.12em] text-inkwell uppercase no-underline"
        >
          Lane
        </a>

        <nav className="flex items-center gap-0.5 md:gap-1" aria-label="Навигация">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link !px-2 !py-1 text-[12px] md:!px-3 md:text-[13px]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#book" className="btn-orange !px-4 !py-2 text-[12px] md:!px-5">
          Записаться
        </a>
      </div>
    </motion.header>
  )
}
