'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  Laptop,
  Code2,
  Paperclip,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

/* ── Data ── */
const journeyData = [
  {
    id: 'sd',
    level: 'SD',
    institution: 'SDN Wonorejo 1',
    period: '2012 - 2018',
    Icon: GraduationCap,
    description:
      'Fondasi awal perjalanan belajar. Di sinilah rasa ingin tahu tumbuh: membaca, berhitung, dan mengenal komputer pertama kali.',
    highlight: 'Dasar Pemikiran & Logika',
    tag: '#AwalPerjalanan',
    rotation: '-3deg',
    offsetY: 'lg:mt-0',
    color: 'from-primary/20 to-primary/10',
    accentColor: 'text-primary',
    borderColor: 'border-primary/30',
    clipRotation: 'rotate-[-12deg]',
    delay: 0,
  },
  {
    id: 'smp',
    level: 'SMP',
    institution: 'SMP GIKI 2 Surabaya',
    period: '2018 - 2021',
    Icon: BookOpen,
    description:
      'Masa transisi penuh eksplorasi. Mulai memahami logika dasar komputer, matematika, dan makin tertarik dengan dunia teknologi digital.',
    highlight: 'Eksplorasi Dunia Digital',
    tag: '#FaseEksplorasi',
    rotation: '3deg',
    offsetY: 'lg:mt-14',
    color: 'from-primary/20 to-primary/10',
    accentColor: 'text-primary',
    borderColor: 'border-primary/30',
    clipRotation: 'rotate-[15deg]',
    delay: 0.08,
  },
  {
    id: 'smk',
    level: 'SMK',
    institution: 'SMK Telkom',
    period: '2024 - 2028 (Target)',
    Icon: Laptop,
    description:
      'Menempuh kejuruan Rekayasa Perangkat Lunak. Mendalami web programming, database, arsitektur software, dan proyek tim secara intensif.',
    highlight: 'Rekayasa Perangkat Lunak',
    tag: '#SoftwareEng',
    rotation: '-2deg',
    offsetY: 'lg:mt-4',
    color: 'from-primary/20 to-primary/10',
    accentColor: 'text-primary',
    borderColor: 'border-primary/30',
    clipRotation: 'rotate-[-8deg]',
    delay: 0.16,
  },
  {
    id: 'dev',
    level: 'DEV',
    institution: 'Proyek & Eksplorasi Mandiri',
    period: '2024 - Sekarang',
    Icon: Code2,
    description:
      'Pengembangan full-stack mandiri dengan Next.js, React, Tailwind CSS, Laravel, Nginx & Docker. Belajar dan membangun setiap hari.',
    highlight: 'Full-Stack & DevOps',
    tag: '#Autodidaktik',
    rotation: '3.5deg',
    offsetY: 'lg:mt-20',
    color: 'from-primary/25 to-primary/10',
    accentColor: 'text-primary',
    borderColor: 'border-primary/40',
    clipRotation: 'rotate-[20deg]',
    delay: 0.24,
  },
]

/* ── Single Polaroid-Style Card Component ── */
function PolaroidCard({
  item,
  reduced,
}: {
  item: (typeof journeyData)[0]
  reduced: boolean
}) {
  const { Icon } = item

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.62, delay: item.delay, ease: EASE_OUT }}
      className={`relative pl-8 md:pl-0 ${item.offsetY}`}
    >
      {/* Mobile timeline node dot */}
      <span
        aria-hidden="true"
        className="md:hidden absolute left-[7px] top-6 z-20 h-3 w-3 rounded-full border-2 border-primary bg-background"
      />

      <div
        className="relative transition-transform duration-300"
        style={{ transform: reduced ? undefined : `rotate(${item.rotation})` }}
      >
        {/* Metallic Paperclip Accent */}
        <div
          className={`absolute -top-3.5 left-6 z-30 text-muted-foreground/80 drop-shadow-md ${item.clipRotation}`}
        >
          <Paperclip size={24} strokeWidth={2.2} />
        </div>

        {/* Polaroid Card Wrapper */}
        <div className="group relative rounded-xl border border-border bg-card/90 p-5 pb-6 shadow-[0_10px_30px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 hover:z-40 hover:scale-[1.03] hover:border-primary/50">
          {/* Top Header Label */}
          <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2.5">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-muted/80 border ${item.borderColor} ${item.accentColor}`}>
                <Icon size={18} />
              </div>
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground">
                  {item.level}
                </span>
                <p className="font-mono text-[10px] text-muted-foreground">
                  {item.period}
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {item.tag}
            </span>
          </div>

          {/* Institution Title */}
          <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
            <span>{item.institution}</span>
            <ArrowUpRight size={16} className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 text-primary shrink-0" />
          </h3>

          {/* Story Description */}
          <p className="mb-4 text-xs sm:text-[13px] leading-relaxed text-muted-foreground">
            {item.description}
          </p>

          {/* Polaroid Footer Badge */}
          <div className={`mt-auto flex items-center justify-between rounded-md bg-gradient-to-r ${item.color} px-3 py-1.5 border ${item.borderColor}`}>
            <span className={`font-mono text-[11px] font-semibold ${item.accentColor}`}>
              {item.highlight}
            </span>
            <Sparkles size={12} className={item.accentColor} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main Section ── */
export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion() ?? false

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  const lineProgress = prefersReduced ? 1 : smoothProgress

  return (
    <section
      id="experience"
      data-drift-color="#181412"
      className="relative border-b border-border overflow-hidden py-24 md:py-32"
    >
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Section Header */}
        <div className="mb-14 md:mb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            02 — Education &amp; Journey
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Pendidikan &amp; Perjalanan.
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground">
            Jejak perjalanan pendidikan dan pengembangan diri dari bangku sekolah dasar hingga menjadi developer.
          </p>
        </div>

        {/* Scrapbook Collage Area with scroll-driven progressive timeline */}
        <div ref={containerRef} className="relative min-h-[460px]">
          {/* Mobile vertical timeline track + progressive fill */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-[12px] top-4 bottom-4 w-[2px] bg-border/60 rounded-full overflow-hidden"
          >
            <motion.div
              className="w-full h-full bg-primary origin-top"
              style={{ scaleY: lineProgress }}
            />
          </div>

          {/* Desktop SVG Winding Timeline: muted dashed guide + scroll-filled solid path */}
          <svg
            className="absolute inset-0 h-full w-full pointer-events-none z-0 hidden md:block"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {/* Base guide track */}
            <path
              d="M 110,95 C 240,185 310,105 415,240 C 520,375 615,120 725,175 C 815,220 875,305 925,360"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="10 10"
              strokeLinecap="round"
              className="text-border"
            />
            {/* Scroll-driven progressive fill */}
            <motion.path
              d="M 110,95 C 240,185 310,105 415,240 C 520,375 615,120 725,175 C 815,220 875,305 925,360"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="text-primary"
              style={{ pathLength: lineProgress }}
            />
          </svg>

          {/* Cards Grid — Offset Scrapbook Layout */}
          <div className="relative z-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {journeyData.map((item) => (
              <PolaroidCard key={item.id} item={item} reduced={prefersReduced} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
