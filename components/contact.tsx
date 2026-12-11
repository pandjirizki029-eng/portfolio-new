'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

const socials = [
  { label: 'GitHub', href: 'https://github.com/pandjirizki029-eng' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pandji-rizki-927ba3421' },
  { label: 'Instagram', href: 'https://www.instagram.com/fyxx_jull?igsh=aXBrdTR6cGxjNnQx' },
]

export function Contact() {
  const prefersReduced = useReducedMotion() ?? false

  return (
    <section id="contact" data-drift-color="#1a1411" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-20 md:py-32">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
        >
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            05 — Contact
          </p>

          <h2 className="mt-6 text-balance text-3xl font-bold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
            Interested in collaborating
            <br />
            or building together?
          </h2>

          <a
            href="mailto:pandjirizki24@gmail.com"
            className="mt-10 inline-flex items-center gap-2.5 sm:gap-3 text-xl font-bold tracking-tight underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary sm:text-3xl md:text-4xl break-all sm:break-normal"
          >
            pandjirizki24@gmail.com
            <ArrowUpRight className="text-primary shrink-0" size={28} />
          </a>

          <ul className="mt-12 flex flex-wrap gap-6">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
