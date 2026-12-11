'use client'

import { useEffect, useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

export function FloatingCubeBackground() {
  const prefersReduced = useReducedMotion() ?? false
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const { scrollYProgress } = useScroll()

  // Smooth spring scrub for organic 60fps momentum
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
    restDelta: 0.0005,
  })

  // Keyframe stops along page scroll:
  // 0.00 -> Hero (right / top-right)
  // 0.20 -> End of Hero, beginning diagonal descent
  // 0.52 -> Who am I / About / Terminal (bottom-left)
  // 0.80 -> Education / Karya & Prestasi (sweeping right)
  // 1.00 -> Certificates / Contact (bottom-right balance)
  const stops = [0, 0.2, 0.52, 0.8, 1]

  const x = useTransform(
    smoothProgress,
    stops,
    isMobile
      ? ['22vw', '16vw', '-20vw', '8vw', '18vw']
      : ['29vw', '24vw', '-30vw', '12vw', '26vw']
  )

  const y = useTransform(
    smoothProgress,
    stops,
    isMobile
      ? ['-14vh', '-4vh', '16vh', '12vh', '20vh']
      : ['-10vh', '0vh', '22vh', '10vh', '18vh']
  )

  const rotate = useTransform(
    smoothProgress,
    stops,
    isMobile ? [-6, 0, 18, 32, 42] : [-8, -2, 22, 40, 54]
  )

  const scale = useTransform(
    smoothProgress,
    stops,
    isMobile ? [0.96, 0.92, 0.86, 0.94, 0.98] : [1.02, 0.96, 0.88, 1.0, 1.08]
  )

  // Keep opacity controlled so text & terminal contrast stay sharp everywhere
  const opacity = useTransform(
    smoothProgress,
    stops,
    isMobile ? [0.15, 0.13, 0.12, 0.14, 0.15] : [0.24, 0.21, 0.18, 0.21, 0.23]
  )

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center"
    >
      <motion.div
        style={
          prefersReduced
            ? {
                x: isMobile ? '20vw' : '28vw',
                y: isMobile ? '-12vh' : '-8vh',
                rotate: -8,
                scale: 1,
                opacity: isMobile ? 0.13 : 0.2,
              }
            : {
                x,
                y,
                rotate,
                scale,
                opacity,
                willChange: 'transform, opacity',
              }
        }
        className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[460px] md:h-[460px] lg:w-[540px] lg:h-[540px] xl:w-[600px] xl:h-[600px] flex items-center justify-center"
      >
        {/* Subtle warm ambient halo behind the sculpture so dark facets separate cleanly */}
        <div className="absolute inset-[14%] rounded-full bg-primary/[0.08] blur-3xl" />

        <img
          src="/images/objek.png"
          alt=""
          width={1024}
          height={1024}
          decoding="async"
          draggable={false}
          className="relative w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle at center, black 62%, transparent 98%)',
            maskImage:
              'radial-gradient(circle at center, black 62%, transparent 98%)',
          }}
        />
      </motion.div>
    </div>
  )
}
