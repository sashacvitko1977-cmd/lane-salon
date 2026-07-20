import { type FormEvent, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal'
import { contacts, images } from '../data/content'

export function Booking() {
  const [sent, setSent] = useState(false)
  const reduce = useReducedMotion()

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section
      id="book"
      className="shell flex min-h-[calc(100svh-3.5rem)] items-center border-t border-mist-gray py-5 md:min-h-[calc(100svh-4rem)] md:py-6"
    >
      <div className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="caption mb-2">запись</p>
            <h2 className="font-display mb-3 text-[clamp(1.65rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-inkwell">
              запишитесь
              <br />
              на визит
            </h2>
            <p className="mb-4 max-w-sm text-[14px] text-smoke">
              Маникюр, педикюр, ресницы, брови — подтвердим время в рабочий день.
            </p>
            <div className="space-y-1.5 text-[14px]">
              <a
                href={contacts.phoneHref}
                className="block font-medium text-inkwell no-underline hover:text-ember-orange"
              >
                {contacts.phone}
              </a>
              <a
                href={contacts.emailHref}
                className="block text-smoke no-underline hover:text-ember-orange"
              >
                {contacts.email}
              </a>
              <div className="flex flex-wrap gap-2 pt-3">
                <a
                  href={contacts.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-mist-gray bg-white px-3.5 py-2 text-[13px] font-medium text-inkwell no-underline transition-colors hover:border-ember-orange hover:text-ember-orange"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  {contacts.telegramLabel}
                </a>
                <a
                  href={contacts.vk}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-mist-gray bg-white px-3.5 py-2 text-[13px] font-medium text-inkwell no-underline transition-colors hover:border-ember-orange hover:text-ember-orange"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.32 14.27h-1.46c-.55 0-.72-.44-1.71-1.42-.86-.83-1.24-.94-1.45-.94-.3 0-.38.08-.38.49v1.3c0 .35-.11.56-1.03.56-1.52 0-3.2-.92-4.39-2.63-1.79-2.48-2.28-4.34-2.28-4.72 0-.21.08-.4.49-.4h1.46c.37 0 .51.17.65.56.71 2.05 1.9 3.85 2.39 3.85.18 0 .27-.09.27-.55v-2.13c-.06-.98-.58-1.06-.58-1.41 0-.17.14-.34.37-.34h2.3c.31 0 .42.17.42.53v2.87c0 .31.14.42.23.42.18 0 .33-.11.66-.44 1.02-1.14 1.75-2.9 1.75-2.9.1-.21.26-.4.63-.4h1.46c.44 0 .53.23.44.53-.18.86-1.96 3.36-1.96 3.36-.16.25-.22.36 0 .64.16.21.7.69 1.06 1.11.66.75 1.17 1.38 1.31 1.81.13.43-.07.65-.5.65z" />
                  </svg>
                  {contacts.vkLabel}
                </a>
              </div>
              <p className="caption pt-3">{contacts.address}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="overflow-hidden rounded-[16px]">
            <div className="relative h-[180px] w-full overflow-hidden bg-soft-gray sm:h-[200px] md:h-[220px]">
              <img
                src={images.community}
                alt="Салон LANE"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="bg-tangerine-blaze p-5 text-white md:p-6">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-4 text-center"
                  >
                    <p className="mb-1 text-[20px] font-light text-white">спасибо</p>
                    <p className="text-[13px] text-white/90">Мы скоро свяжемся.</p>
                    <button
                      type="button"
                      className="btn-on-orange mx-auto mt-4 max-w-[180px] !py-2.5 text-[13px]"
                      onClick={() => setSent(false)}
                    >
                      ещё раз
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={onSubmit}
                    className="mx-auto grid max-w-md gap-2.5 sm:grid-cols-2"
                  >
                    <p className="text-[18px] font-light tracking-[-0.03em] text-white sm:col-span-2">
                      заявка
                    </p>
                    <input
                      className="field !min-h-[42px] !py-2"
                      type="text"
                      name="name"
                      required
                      placeholder="Имя"
                      autoComplete="name"
                    />
                    <input
                      className="field !min-h-[42px] !py-2"
                      type="tel"
                      name="phone"
                      required
                      placeholder="Телефон"
                      autoComplete="tel"
                    />
                    <select
                      className="field !min-h-[42px] !py-2 sm:col-span-2"
                      name="service"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Услуга
                      </option>
                      <option value="manicure">Маникюр</option>
                      <option value="pedicure">Педикюр</option>
                      <option value="lashes">Ресницы</option>
                      <option value="brows">Брови</option>
                    </select>
                    <button
                      type="submit"
                      className="btn-on-orange !py-2.5 text-[13px] sm:col-span-2"
                    >
                      отправить
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
