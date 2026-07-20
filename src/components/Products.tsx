import { motion, useReducedMotion } from 'framer-motion'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { services } from '../data/content'

export function Products() {
  const reduce = useReducedMotion()

  return (
    <section
      id="services"
      className="shell flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-t border-mist-gray py-5 md:min-h-[calc(100svh-4rem)] md:py-6"
    >
      <Reveal>
        <div className="mb-4 flex items-end justify-between gap-3 md:mb-5">
          <div>
            <p className="caption mb-1">меню</p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-inkwell">
              услуги салона
            </h2>
          </div>
          <a
            href="#book"
            className="body-sm shrink-0 text-inkwell no-underline underline decoration-mist-gray underline-offset-4 hover:text-ember-orange"
          >
            запись ›
          </a>
        </div>
      </Reveal>

      <Stagger className="grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4 md:gap-4">
        {services.map((s) => (
          <StaggerItem key={s.id} className="min-h-0 h-full">
            <motion.article
              className="card-product group flex h-full min-h-0 flex-col"
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <div className="aspect-square w-full shrink-0 overflow-hidden bg-soft-gray md:aspect-[5/4]">
                <motion.img
                  src={s.image}
                  alt={s.title}
                  className="img-cover"
                  loading="lazy"
                  whileHover={reduce ? undefined : { scale: 1.05 }}
                  transition={{ duration: 0.45 }}
                />
              </div>
              <div className="flex flex-1 flex-col gap-0.5 p-2.5 md:p-3">
                {s.tag ? (
                  <p className="text-[10px] tracking-wide text-ember-orange uppercase">
                    {s.tag}
                  </p>
                ) : (
                  <p className="text-[10px] invisible">·</p>
                )}
                <h3 className="text-[13px] font-medium leading-tight text-inkwell md:text-[14px]">
                  {s.title}
                </h3>
                <p className="text-[11px] leading-snug text-smoke md:text-[12px]">
                  {s.text}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                  <p className="text-[12px] font-medium text-inkwell md:text-[13px]">
                    {s.price}
                  </p>
                  <a
                    href="#book"
                    className="rounded-full bg-ember-orange px-3 py-1.5 text-[11px] font-medium text-white no-underline transition-colors hover:bg-tangerine-blaze"
                  >
                    Запись
                  </a>
                </div>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
