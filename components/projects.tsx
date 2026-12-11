'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion'
import {
  Award,
  ArrowUpRight,
  Layers,
  Sparkles,
  Terminal,
  X,
  ZoomIn,
} from 'lucide-react'
import { projectsData as sharedProjectsData } from '@/lib/projects-data'

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

/* ── 10 Real Projects with Custom Titles & User Images ── */
const projectsData = sharedProjectsData.map((p) => ({
  id: p.id,
  slug: p.slug,
  fileNo: p.fileNo,
  category: p.category,
  title: p.title,
  subtitle: p.subtitle,
  year: p.year,
  status: p.status,
  image: p.image,
  tags: p.tags,
  icon: p.icon,
}))

/* ── 4 Certificates with User Images ── */
const certificatesData = [
  {
    id: 'c1',
    fileNo: 'CERT_01',
    category: 'CERTIFICATION',
    title: 'Junior Web Developer (JWD)',
    issuer: 'Kominfo / BNSP Indonesia',
    year: '2025',
    credentialId: 'CERT-BNSP-88921',
    image: '/images/certif3.png',
    tags: ['BNSP Standard', 'Web Development'],
    icon: Award,
  },
  {
    id: 'c2',
    fileNo: 'CERT_02',
    category: 'COMPETENCY',
    title: 'Sertifikat Kompetensi Keahlian RPL',
    issuer: 'SMK Telkom Malang / BNSP',
    year: '2025',
    credentialId: 'STC-RPL-2025-091',
    image: '/images/certif4.png',
    tags: ['Software Engineering', 'Full Stack'],
    icon: Terminal,
  },
  {
    id: 'c3',
    fileNo: 'CERT_03',
    category: 'SPECIALIZATION',
    title: 'Cloud & DevOps Competency Certificate',
    issuer: 'Dicoding / Tech Skill Center',
    year: '2025',
    credentialId: 'STC-SYS-2025-114',
    image: '/images/certif5.png',
    tags: ['Docker', 'Nginx', 'Cloud Infrastructure'],
    icon: Layers,
  },
  {
    id: 'c4',
    fileNo: 'CERT_04',
    category: 'COMPETITION',
    title: 'Penghargaan Prestasi Lomba Kompetensi',
    issuer: 'LKS / Instansi Pendidikan',
    year: '2025',
    credentialId: 'AWS-SA-2025-044',
    image: '/images/certif6.png',
    tags: ['First Winner', 'Speed Coding'],
    icon: Sparkles,
  },
]

/* ═══════════════════════════════════════════════════════════════════════
   03 — KARYA & PRESTASI: Sticky Scroll-Driven Horizontal Track (pan)
   ═══════════════════════════════════════════════════════════════════════ */
export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion() ?? false

  const [maxTranslate, setMaxTranslate] = useState(0)
  const [activeIndex, setActiveIndex] = useState(1)

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return
      const overflow = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth)
      setMaxTranslate(overflow)
    }

    measure()
    const ro = new ResizeObserver(measure)
    if (viewportRef.current) ro.observe(viewportRef.current)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.25,
    restDelta: 0.0005,
  })

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const idx = Math.min(
      projectsData.length,
      Math.max(1, Math.round(latest * (projectsData.length - 1)) + 1)
    )
    setActiveIndex(idx)
  })

  const scrollHeightPx = maxTranslate > 0 ? Math.round(maxTranslate * 0.85) : 1400

  return (
    <section
      ref={sectionRef}
      id="work"
      data-drift-color="#121318"
      className="relative border-b border-border w-full"
      style={
        prefersReduced
          ? undefined
          : { height: `calc(100vh + ${scrollHeightPx}px)` }
      }
    >
      {/* Sticky Viewport Stage */}
      <div
        className={
          prefersReduced
            ? 'relative py-20 md:py-28'
            : 'sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden pt-16 pb-8'
        }
      >
        {/* Subtle ambient radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[420px] bg-primary/[0.045] blur-[150px]"
        />

        {/* Header Row */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 mb-7 sm:mb-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                03 — Karya &amp; Prestasi
              </p>
              <h2 className="mt-2.5 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Karya &amp; <span className="text-primary">Prestasi.</span>
              </h2>
            </div>

            {/* Live scrub progress bar & tabular index */}
            {!prefersReduced && (
              <div className="flex items-center gap-4 sm:pb-1">
                <span className="font-mono text-xs tracking-widest text-muted-foreground tabular-nums">
                  <span className="text-foreground font-bold">
                    {String(activeIndex).padStart(2, '0')}
                  </span>
                  {' / '}
                  {String(projectsData.length).padStart(2, '0')}
                </span>
                <div className="h-[2px] w-28 sm:w-40 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full w-full origin-left bg-primary"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Track Viewport */}
        <div
          ref={viewportRef}
          className={
            prefersReduced
              ? 'relative z-10 w-full overflow-x-auto snap-x snap-mandatory px-5 sm:px-6 pb-4'
              : 'relative z-10 w-full overflow-hidden'
          }
        >
          <motion.div
            ref={trackRef}
            style={prefersReduced ? undefined : { x, willChange: 'transform' }}
            className="flex items-stretch gap-5 sm:gap-7 px-5 sm:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] w-max"
          >
            {projectsData.map((project) => (
              <article
                key={project.id}
                className="group relative flex w-[82vw] sm:w-[400px] md:w-[440px] flex-none snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card/85 shadow-[0_14px_40px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition-[border-color,transform] duration-200 hover:border-primary/45"
              >
                {/* Project Image Frame */}
                <Link
                  href={`/project/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
                  aria-label={`Lihat detail proyek ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 82vw, 440px"
                    draggable={false}
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Localized bottom scrim for metadata readability */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-md border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-md">
                      {project.fileNo}
                    </span>
                    <span className="rounded-md border border-white/15 bg-black/65 px-2 py-1 font-mono text-[10px] text-white/75 backdrop-blur-md tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-[transform,background-color,border-color] duration-200 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground group-hover:scale-105">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                      <Link href={`/project/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/70">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-background/50 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   04 — LISENSI & SERTIFIKASI: Clean Editorial Grid + Staggered Reveal
   ═══════════════════════════════════════════════════════════════════════ */
export function Certificates() {
  const prefersReduced = useReducedMotion() ?? false
  const [selectedCert, setSelectedCert] = useState<(typeof certificatesData)[0] | null>(null)

  useEffect(() => {
    if (!selectedCert) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedCert])

  return (
    <section
      id="certificates"
      data-drift-color="#161412"
      className="relative border-b border-border py-20 md:py-28 w-full overflow-hidden"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mb-12 md:mb-16 max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            04 — Lisensi &amp; Sertifikasi
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Lisensi &amp; <span className="text-primary">Sertifikasi.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
            Validasi kompetensi resmi di bidang pengembangan web, rekayasa perangkat lunak, dan infrastruktur cloud.
          </p>
        </motion.div>

        {/* 2-Column Editorial Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {certificatesData.map((cert, idx) => {
            const Icon = cert.icon
            return (
              <motion.article
                key={cert.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.58,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: EASE_OUT,
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/75 shadow-[0_10px_30px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,transform] duration-200 hover:border-primary/45 hover:-translate-y-1"
              >
                {/* Certificate Preview Image */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-muted text-left cursor-pointer"
                  aria-label={`Perbesar sertifikat ${cert.title}`}
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-md border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-md">
                      {cert.fileNo}
                    </span>
                    <span className="rounded-md border border-white/15 bg-black/65 px-2 py-1 font-mono text-[10px] text-white/75 backdrop-blur-md tabular-nums">
                      {cert.year}
                    </span>
                  </div>

                  <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md transition-colors group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
                    <ZoomIn size={13} />
                    Inspect
                  </span>
                </button>

                {/* Certificate Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                        <Icon size={13} />
                        {cert.category}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {cert.credentialId}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-border/70">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-background/50 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                    {selectedCert.fileNo} · {selectedCert.issuer}
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-foreground">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Tutup pratinjau sertifikat"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="relative aspect-[16/10] w-full bg-black/60">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
