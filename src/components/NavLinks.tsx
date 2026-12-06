"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

export type NavItem = { href: string; label: string; desktopOnly?: boolean }

// Viewport fraction a section's top must pass to become current
const ACTIVE_LINE = 0.4
// Longer than SmoothScroll's 1.2s max, so the sections in between don't flash
const CLICK_LOCK_MS = 1300

// animate is false when the indicator reappears, so it fades in instead of sliding from a stale position
type IndicatorBox = { x: number; y: number; w: number; h: number; visible: boolean; animate: boolean }

export default function NavLinks ({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  const onHome = pathname === "/"
  // null until mounted, so a reload mid-scroll doesn't flash "Home" before hydration
  const [current, setCurrent] = useState<string | null>(() =>
    onHome ? null : items.find((item) => item.href === pathname)?.href ?? null
  )
  const [box, setBox] = useState<IndicatorBox | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const currentRef = useRef(current)

  useEffect(() => {
    if (!onHome) return
    const tracked = items.flatMap(({ href }) => {
      const id = href.split("#")[1]
      return id ? [{ href, id }] : []
    })
    let frame = 0
    let lockedUntil = 0
    let unlockTimer: ReturnType<typeof setTimeout> | undefined

    const update = () => {
      frame = 0
      if (performance.now() < lockedUntil) return
      const root = document.documentElement
      let next = tracked[0].href
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
        // At the bottom the last section may never reach the line
        next = tracked[tracked.length - 1].href
      } else {
        for (const { href, id } of tracked) {
          const top = document.getElementById(id)?.getBoundingClientRect().top
          if (top !== undefined && top <= window.innerHeight * ACTIVE_LINE) next = href
        }
      }
      setCurrent(next)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest("a")
      if (!link?.href) return
      const url = new URL(link.href)
      if (url.origin !== location.origin || url.pathname !== location.pathname) return
      const href = tracked.find(({ id }) => id === url.hash.slice(1))?.href
      if (!href) return
      setCurrent(href)
      lockedUntil = performance.now() + CLICK_LOCK_MS
      clearTimeout(unlockTimer)
      unlockTimer = setTimeout(schedule, CLICK_LOCK_MS)
    }
    const unlock = () => {
      lockedUntil = 0
    }

    update()
    const interrupts = ["wheel", "touchstart", "keydown"] as const
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    document.addEventListener("click", onClick)
    interrupts.forEach((type) => window.addEventListener(type, unlock, { passive: true }))
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(unlockTimer)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      document.removeEventListener("click", onClick)
      interrupts.forEach((type) => window.removeEventListener(type, unlock))
    }
  }, [items, onHome])

  const measure = () => {
    const nav = navRef.current
    const href = currentRef.current
    const link = nav && href ? nav.querySelector<HTMLAnchorElement>(`a[href="${href}"]`) : null
    // Hidden link ("Home" on mobile): fade out in place
    if (!nav || !link || !link.offsetParent) {
      setBox((prev) => prev && { ...prev, visible: false })
      return
    }
    const n = nav.getBoundingClientRect()
    const r = link.getBoundingClientRect()
    setBox((prev) => ({ x: r.left - n.left, y: r.top - n.top, w: r.width, h: r.height, visible: true, animate: !!prev?.visible }))
  }

  // Before paint, so the indicator moves in the same frame as the text color
  useLayoutEffect(() => {
    currentRef.current = current
    measure()
  }, [current])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const observer = new ResizeObserver(() => measure())
    observer.observe(nav)
    return () => observer.disconnect()
  }, [])

  const motion = box?.animate ? "transition-[transform,width,height,opacity] duration-500 ease-in-out" : "transition-opacity duration-300"
  const opacity = box?.visible ? 1 : 0

  return (
    <nav ref={navRef} className="relative">
      {/* Painted under the links, which are relative */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 hidden lg:block rounded-full bg-neutral-900/10 ${motion}`}
        style={box ? { transform: `translate(${box.x}px, ${box.y}px)`, width: box.w, height: box.h, opacity } : { opacity: 0 }}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 lg:hidden h-0.5 rounded-full bg-neutral-900 ${motion}`}
        style={box ? { transform: `translate(${box.x}px, ${box.y + box.h + 2}px)`, width: box.w, opacity } : { opacity: 0 }}
      />
      <ul className="flex flex-row flex-wrap justify-center gap-x-3 max-[360px]:gap-x-2.5 gap-y-1 lg:gap-1 py-1 lg:py-0 text-sm max-[360px]:text-xs lg:text-base font-normal">
        {items.map(({ href, label, desktopOnly }) => {
          const isCurrent = href === current
          return (
            <li key={href} className={desktopOnly ? "hidden lg:block" : undefined}>
              <Link
                href={href}
                aria-current={isCurrent ? "true" : undefined}
                className={`relative block lg:px-4 lg:py-2 rounded-full transition-colors duration-200 ${
                  isCurrent ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
