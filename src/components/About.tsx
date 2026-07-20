import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal'
import { images } from '../data/content'

export function About() {
  const reduce = useReducedMotion()

  return (
    <section
      id="about"
      className="shell flex min-h-[calc(100svh-3.5rem)] items-center border-t border-mist-gray py-5 md:min-h-[calc(100svh-4rem)] md:py-6"
    >
      <div className="grid w-full items-center gap-6 lg:grid-cols-2 lg:gap-12">
        <Reveal variant="scale">
          <div className="overflow-hidden rounded-[16px]">
            <img
              src={images.about}
              alt="Работа в салоне LANE"
              className="aspect-[16/10] w-full object-cover md:aspect-[4/3]"
              loading="lazy"
            />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="caption mb-2">о салоне</p>
            <h2 className="font-display mb-3 text-[clamp(1.65rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-inkwell">
              аккуратно.
              <br />
              ровно. спокойно.
            </h2>
            <p className="body mb-3 max-w-md text-[14px] text-graphite-black md:text-[15px]">
              LANE — маникюр, педикюр, ресницы и брови. Без спешки и шаблонных
              решений.
            </p>
            <p className="body-sm mb-6 max-w-md text-smoke">
              Для тех, кому важны форма, стойкость и результат после визита.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-8">
              <div>
                <motion.p
                  className="text-[40px] font-light tracking-[-0.06em] text-inkwell md:text-[48px]"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  4
                </motion.p>
                <p className="caption">направления</p>
              </div>
              <div>
                <motion.p
                  className="text-[40px] font-light tracking-[-0.06em] text-inkwell md:text-[48px]"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 }}
                >
                  1:1
                </motion.p>
                <p className="caption">мастер — гость</p>
              </div>
              <div>
                <motion.p
                  className="text-[40px] font-light tracking-[-0.06em] text-inkwell md:text-[48px]"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 }}
                >
                  98%
                </motion.p>
                <p className="caption">возвращаются</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
