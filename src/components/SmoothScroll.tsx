"use client"

import { useEffect } from "react"

// Eased scroll for same-page anchor clicks: the native smooth scroll can't be tuned and starts too fast

// Quad rather than cubic, which ramps up too slowly
const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

const durationFor = (distance: number) => Math.min(1200, Math.max(600, 450 + distance * 0.15))

export default function SmoothScroll () {
  useEffect(() => {
    let frame = 0
    const cancel = () => cancelAnimationFrame(frame)

    const onClick = (event: MouseEvent) => {
      // detail 0 is keyboard activation: keep the native jump, which also moves focus
      if (event.defaultPrevented || event.button !== 0 || event.detail === 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

      const link = (event.target as Element).closest("a")
      if (!link?.href || link.target === "_blank") return
      const url = new URL(link.href)
      const samePage = url.origin === location.origin && url.pathname === location.pathname && url.search === location.search
      const target = samePage && url.hash.length > 1 ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null
      if (!target) return

      event.preventDefault()
      cancel()

      const root = document.documentElement
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      // Clamped to the max scroll, so the ease-out still lands on short pages
      const targetY = () =>
        Math.min(Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset), root.scrollHeight - window.innerHeight)

      const from = window.scrollY
      const duration = durationFor(Math.abs(targetY() - from))
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        // "instant": otherwise the CSS smooth behavior animates each frame
        window.scrollTo({ top: from + (targetY() - from) * easeInOutQuad(t), behavior: "instant" })
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
      history.pushState(null, "", url.hash)
    }

    const interrupts = ["wheel", "touchstart", "keydown"] as const
    // Capture phase: runs before next/link, which then skips the prevented click
    document.addEventListener("click", onClick, { capture: true })
    interrupts.forEach((type) => window.addEventListener(type, cancel, { passive: true }))
    return () => {
      cancel()
      document.removeEventListener("click", onClick, { capture: true })
      interrupts.forEach((type) => window.removeEventListener(type, cancel))
    }
  }, [])

  return null
}
