'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Lanyard } from '@/components/lanyard'
import { AnimatedGreeting } from '@/components/animated-greeting'

const HERO_STATS = [
  { from: 2000, target: 2024, suffix: '', label: 'Perjalanan Dimulai', duration: 1300 },
  { from: 2000, target: 2028, suffix: '', label: 'Target Kelulusan', duration: 1400 },
  { from: 0, target: 20, suffix: '+', label: 'Teknologi Dikuasai', duration: 1350 },
  { from: 0, target: 10, suffix: '+', label: 'Proyek Dikerjakan', duration: 1250 },
]

function HeroCountUp({
  from,
  target,
  suffix,
  duration,
  active,
  reduced,
}: {
  from: number
  target: number
  suffix: string
  duration: number
  active: boolean
  reduced: boolean
}) {
  const [value, setValue] = useState(reduced ? target : from)

  useEffect(() => {
    if (reduced) {
      setValue(target)
      return
    }
    if (!active) return

    let startTime: number | null = null
    let rafId = 0

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Cubic ease-out so the final digits settle deliberately
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + (target - from) * eased))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [from, target, duration, active, reduced])

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

export function Hero() {
  const prefersReduced = useReducedMotion() ?? false
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, amount: 0.45 })

  return (
    <section
      id="top"
      data-drift-color="#171412"
      className="relative border-b border-border overflow-visible"
    >
      {/* ── Minimalist Tech Background ── */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Subtle top edge */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* Faint ambient glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-32 rounded-full bg-primary/5 blur-3xl" />

        {/* Vignette gradients */}
        <div className="absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[var(--drift-bg,var(--background))] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[var(--drift-bg,var(--background))] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        {/* 2-column layout: LEFT text | RIGHT lanyard */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-12 sm:pt-20 md:pt-24">
          {/* ── LEFT: all text content ── */}
          <div className="flex flex-col justify-center gap-5 sm:gap-6 pb-6 md:pb-16 pt-2 md:pt-0">
            {/* Hi I'm + staggered masked headline */}
            <div>
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                <AnimatedGreeting />
              </motion.div>

              <h1 className="font-black leading-[1.02] tracking-tighter text-balance">
                <span className="block overflow-hidden pb-1.5 -mb-1.5">
                  <motion.span
                    className="block text-[2.25rem] sm:text-5xl md:text-5xl lg:text-6xl text-foreground/95"
                    initial={prefersReduced ? false : { y: '108%', opacity: 0.01 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT }}
                  >
                    Muhammad Pandji
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-2 -mb-2 mt-1 sm:mt-0.5">
                  <motion.span
                    className="block text-[2rem] sm:text-5xl md:text-5xl lg:text-6xl text-primary italic"
                    initial={prefersReduced ? false : { y: '108%', opacity: 0.01 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.76, delay: 0.2, ease: EASE_OUT }}
                  >
                    Ar Rizky Munib
                  </motion.span>
                </span>
              </h1>
            </div>

            {/* Role & Status Badge */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT }}
              className="mt-1 inline-flex self-start items-center gap-2 rounded-full border border-border bg-background/50 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-muted-foreground backdrop-blur-sm"
            >
              <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
              </span>
              <span>
                Available <span className="hidden sm:inline">for Work</span>
              </span>
              <span className="mx-1 text-border">|</span>
              <span className="text-foreground">Software Dev</span>
            </motion.div>

            {/* Description + CTA */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: EASE_OUT }}
              className="flex flex-col gap-5 mt-1"
            >
              <p className="text-sm sm:text-base leading-relaxed text-pretty text-muted-foreground max-w-[44ch]">
                Siswa SMK Telkom Sidoarjo jurusan SIJA. Spesialisasi saya ada pada arsitektur Cloud, DevOps, dan web development: membangun infrastruktur yang andal dan aplikasi yang mengatasi tantangan riil.
              </p>
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 self-start rounded-full bg-primary px-5 py-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-primary-foreground transition-[background-color,transform,opacity] duration-150 hover:bg-primary/90 active:scale-[0.97]"
              >
                View Projects
                <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT: Lanyard ── */}
          <div className="flex justify-center items-start pt-2 md:pt-4">
            <div className="w-full max-w-[300px] sm:max-w-[320px]">
              <Lanyard />
            </div>
          </div>
        </div>

        {/* Stats strip with count-up */}
        <div ref={statsRef} className="border-t border-border py-6 sm:py-7">
          <div className="grid grid-cols-2 gap-y-5 gap-x-4 sm:grid-cols-4 text-center">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={statsInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_OUT }}
                className="px-2"
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  <HeroCountUp
                    from={stat.from}
                    target={stat.target}
                    suffix={stat.suffix}
                    duration={stat.duration}
                    active={statsInView}
                    reduced={prefersReduced}
                  />
                </div>
                <div className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
