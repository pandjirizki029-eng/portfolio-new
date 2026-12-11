'use client'

import { useEffect } from 'react'

type RGB = [number, number, number]

function parseHex(hex: string): RGB {
  const clean = hex.replace('#', '').trim()
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean
  const num = parseInt(full, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ]
}

export function ScrollDrift() {
  useEffect(() => {
    const root = document.documentElement
    let rafId = 0
    let currentRgb: RGB = [23, 20, 18]
    let targetRgb: RGB = [23, 20, 18]
    let initialized = false

    const computeTarget = (): RGB | null => {
      if (root.classList.contains('light')) return null
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-drift-color]')
      )
      if (sections.length === 0) return null

      const probeY = window.scrollY + window.innerHeight * 0.45
      const stops = sections.map((el) => {
        const rect = el.getBoundingClientRect()
        const top = rect.top + window.scrollY
        const center = top + Math.min(rect.height * 0.35, window.innerHeight * 0.6)
        return {
          y: center,
          rgb: parseHex(el.dataset.driftColor || '#171412'),
        }
      })

      if (probeY <= stops[0].y) return stops[0].rgb
      const last = stops[stops.length - 1]
      if (probeY >= last.y) return last.rgb

      for (let i = 0; i < stops.length - 1; i++) {
        const a = stops[i]
        const b = stops[i + 1]
        if (probeY >= a.y && probeY <= b.y) {
          const span = Math.max(b.y - a.y, 1)
          const t = Math.min(Math.max((probeY - a.y) / span, 0), 1)
          // Smoothstep for gentle tonal drift
          const eased = t * t * (3 - 2 * t)
          return lerpRgb(a.rgb, b.rgb, eased)
        }
      }

      return stops[0].rgb
    }

    const applyColor = (rgb: RGB) => {
      root.style.setProperty('--drift-bg', `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`)
    }

    const updateTarget = () => {
      if (root.classList.contains('light')) {
        root.style.removeProperty('--drift-bg')
        return
      }
      const next = computeTarget()
      if (!next) return
      targetRgb = next
      if (!initialized) {
        currentRgb = next
        applyColor(currentRgb)
        initialized = true
      }
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tick = () => {
      if (!root.classList.contains('light')) {
        const rate = prefersReduced ? 1 : 0.12
        const nextR = currentRgb[0] + (targetRgb[0] - currentRgb[0]) * rate
        const nextG = currentRgb[1] + (targetRgb[1] - currentRgb[1]) * rate
        const nextB = currentRgb[2] + (targetRgb[2] - currentRgb[2]) * rate

        const changed =
          Math.abs(nextR - currentRgb[0]) > 0.15 ||
          Math.abs(nextG - currentRgb[1]) > 0.15 ||
          Math.abs(nextB - currentRgb[2]) > 0.15

        if (changed) {
          currentRgb = [nextR, nextG, nextB]
          applyColor([
            Math.round(currentRgb[0]),
            Math.round(currentRgb[1]),
            Math.round(currentRgb[2]),
          ])
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    updateTarget()
    rafId = requestAnimationFrame(tick)

    window.addEventListener('scroll', updateTarget, { passive: true })
    window.addEventListener('resize', updateTarget, { passive: true })

    // Observe theme class changes on <html>
    const mo = new MutationObserver(() => {
      initialized = false
      updateTarget()
    })
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateTarget)
      window.removeEventListener('resize', updateTarget)
      mo.disconnect()
      root.style.removeProperty('--drift-bg')
    }
  }, [])

  return null
}
