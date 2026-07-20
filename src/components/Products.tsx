import { motion, useReducedMotion } from 'framer-motion'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { services } from '../data/content'

export function Products() {
  const reduce = useReducedMotion()

  return (
    <section
      id="services"
      className="shell flex min-h-0 flex-col justify-center border-t border-mist-gray py-10 md:py-14 lg:py-16"
    >
      <Reveal>
        <div className="mb-6 flex items-end justify-between gap-3 md:mb-8">
          <div>
            <p className="caption mb-1">меню</p>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-inkwell">
              услуги салона
            </h2>
            <p className="mt-2 max-w-lg text-[14px] text-smoke">
              Четыре направления — от ногтей до взгляда. Прозрачные цены и
              спокойный сервис.
            </p>
          </div>
          <a
            href="#book"
            className="body-sm shrink-0 text-inkwell no-underline underline decoration-mist-gray underline-offset-4 hover:text-ember-orange"
          >
            запись ›
          </a>
        </div>
      </Reveal>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {services.map((s) => (
          <StaggerItem key={s.id} className="h-full">
            <motion.article
              className="card-product group flex h-full flex-col overflow-hidden"
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              {/* Compact image — lower height on desktop */}
              <div className="h-[120px] w-full shrink-0 overflow-hidden bg-soft-gray sm:h-[130px] lg:h-[140px]">
                <motion.img
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  whileHover={reduce ? undefined : { scale: 1.04 }}
                  transition={{ duration: 0.45 }}
                />
              </div>

              <div className="flex flex-1 flex-col p-4 md:p-5">
                <div className="mb-1.5 min-h-[14px]">
                  {s.tag ? (
                    <p className="text-[10px] tracking-wide text-ember-orange uppercase">
                      {s.tag}
                    </p>
                  ) : (
                    <span className="block h-[14px]" aria-hidden />
                  )}
                </div>
                <h3 className="font-display text-[1.25rem] font-semibold leading-tight text-inkwell md:text-[1.35rem]">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-smoke md:text-[14px] md:leading-[1.55]">
                  {s.text}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-mist-gray pt-3">
                  <p className="text-[14px] font-semibold text-inkwell md:text-[15px]">
                    {s.price}
                  </p>
                  <a
                    href="#book"
                    className="rounded-full bg-ember-orange px-4 py-2 text-[12px] font-medium text-white no-underline transition-colors hover:bg-tangerine-blaze"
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
