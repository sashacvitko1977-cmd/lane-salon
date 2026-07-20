import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

/** When slowdown begins (fraction of duration) */
const SLOW_FROM = 0.62
/** Slowest rate near the end — keep high enough to avoid “lag” stutter */
const MIN_RATE = 0.45
/** Smooth chase for rate (higher = snappier, still smooth) */
const RATE_SMOOTH = 0.12

function clamp01(t: number) {
  return Math.min(1, Math.max(0, t))
}

function smoothstep(t: number) {
  const x = clamp01(t)
  return x * x * (3 - 2 * x)
}

/** Soft ease — gentle slowdown, no extreme crawl */
function easeSlowdown(p: number) {
  return smoothstep(p)
}

export function Hero() {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef(0)
  const rateRef = useRef(1)

  useEffect(() => {
    if (reduce) return

    const video = videoRef.current
    if (!video) return

    let alive = true

    const tick = () => {
      if (!alive || !video) return

      const duration = video.duration
      if (!Number.isFinite(duration) || duration <= 0) {
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      const t = clamp01(video.currentTime / duration)

      // Restart cleanly — no blackout
      if (t >= 0.998 || video.ended) {
        rateRef.current = 1
        video.playbackRate = 1
        video.currentTime = 0
        void video.play().catch(() => {})
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      let targetRate = 1
      if (t >= SLOW_FROM) {
        const p = (t - SLOW_FROM) / (1 - SLOW_FROM)
        targetRate = Math.max(MIN_RATE, 1 - easeSlowdown(p) * (1 - MIN_RATE))
      }

      rateRef.current += (targetRate - rateRef.current) * RATE_SMOOTH
      if (Math.abs(rateRef.current - targetRate) < 0.002) rateRef.current = targetRate
      if (Math.abs(video.playbackRate - rateRef.current) > 0.001) {
        video.playbackRate = rateRef.current
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    const onReady = () => {
      rateRef.current = 1
      video.playbackRate = 1
      void video.play().catch(() => {})
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }

    if (video.readyState >= 1) onReady()
    else video.addEventListener('loadedmetadata', onReady, { once: true })

    return () => {
      alive = false
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener('loadedmetadata', onReady)
    }
  }, [reduce])

  return (
    <section
      id="top"
      className="shell flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-4 md:min-h-[calc(100svh-4rem)] md:py-5"
    >
      <div className="relative min-h-[calc(100svh-5.5rem)] flex-1 overflow-hidden rounded-[16px] md:min-h-[calc(100svh-6rem)] md:rounded-[20px]">
        {!reduce ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/media/sss.mp4"
            muted
            playsInline
            preload="auto"
            aria-hidden
          />
        ) : (
          <img
            src="/media/hero-nails.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="absolute inset-0 flex flex-col justify-end p-6 md:justify-center md:p-12 lg:p-16">
          <div className="max-w-xl">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="hero-text mb-2 font-display text-[12px] font-semibold tracking-[0.2em] text-white uppercase"
            >
              LANE
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease }}
              className="hero-text font-display text-[clamp(2.1rem,5.5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white"
            >
              ногти, уход
              <br />
              и точный{' '}
              <span className="italic font-medium">сервис</span>
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease }}
              className="hero-text mt-3 max-w-md text-[14px] font-medium leading-snug text-white md:text-[16px]"
            >
              Маникюр, педикюр, ресницы и брови — спокойно и аккуратно.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <a
                href="#services"
                className="btn-orange !px-6 !py-2.5 text-[13px] font-semibold shadow-lg"
              >
                Услуги
              </a>
              <a
                href="#book"
                className="rounded-full border-2 border-white bg-white/10 px-6 py-2.5 text-[13px] font-semibold text-white no-underline shadow-lg backdrop-blur-[2px] transition-colors hover:bg-white hover:text-inkwell"
              >
                Записаться
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
