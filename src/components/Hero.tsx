import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

/** When slowdown begins (fraction of duration) — desktop only */
const SLOW_FROM = 0.72
/** Slowest rate — stay high enough for smooth decode on most devices */
const MIN_RATE = 0.55
/** How often we may assign playbackRate (ms) */
const RATE_UPDATE_MS = 80

function clamp01(t: number) {
  return Math.min(1, Math.max(0, t))
}

function smoothstep(t: number) {
  const x = clamp01(t)
  return x * x * (3 - 2 * x)
}

function isCoarsePointer() {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(max-width: 768px)').matches ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef(0)
  const lastRateSetRef = useRef(0)
  const lastRateRef = useRef(1)

  useEffect(() => {
    if (reduce) return

    const video = videoRef.current
    if (!video) return

    let alive = true
    const mobile = isCoarsePointer()

    // Mobile: native seamless loop, no playbackRate (avoids lag/stutter)
    if (mobile) {
      video.loop = true
      video.playbackRate = 1
      const play = () => {
        void video.play().catch(() => {})
      }
      if (video.readyState >= 2) play()
      else video.addEventListener('canplay', play, { once: true })

      const onEnded = () => {
        video.currentTime = 0
        play()
      }
      video.addEventListener('ended', onEnded)

      return () => {
        alive = false
        video.removeEventListener('ended', onEnded)
        video.removeEventListener('canplay', play)
      }
    }

    // Desktop: gentle slowdown near the end, then hard restart at 1x
    video.loop = false

    const setRate = (rate: number) => {
      const now = performance.now()
      const rounded = Math.round(rate * 100) / 100
      if (Math.abs(rounded - lastRateRef.current) < 0.02) return
      if (now - lastRateSetRef.current < RATE_UPDATE_MS) return
      lastRateSetRef.current = now
      lastRateRef.current = rounded
      try {
        video.playbackRate = rounded
      } catch {
        /* some browsers reject extreme rates */
      }
    }

    const restart = () => {
      lastRateRef.current = 1
      try {
        video.playbackRate = 1
      } catch {
        /* ignore */
      }
      video.currentTime = 0
      void video.play().catch(() => {})
    }

    const tick = () => {
      if (!alive || !video) return

      const duration = video.duration
      if (!Number.isFinite(duration) || duration <= 0) {
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      const t = clamp01(video.currentTime / duration)

      if (t >= 0.995 || video.ended) {
        restart()
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      if (t < SLOW_FROM) {
        setRate(1)
      } else {
        const p = (t - SLOW_FROM) / (1 - SLOW_FROM)
        const target = 1 - smoothstep(p) * (1 - MIN_RATE)
        setRate(Math.max(MIN_RATE, target))
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    const onReady = () => {
      lastRateRef.current = 1
      video.playbackRate = 1
      void video.play().catch(() => {})
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }

    if (video.readyState >= 1) onReady()
    else video.addEventListener('loadedmetadata', onReady, { once: true })

    const onEnded = () => {
      if (!alive) return
      restart()
    }
    video.addEventListener('ended', onEnded)

    return () => {
      alive = false
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener('loadedmetadata', onReady)
      video.removeEventListener('ended', onEnded)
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
            autoPlay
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
