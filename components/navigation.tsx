'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

import { disciplines } from '@/lib/work'
import { cn } from '@/lib/utils'

const links = [
  { href: '/projects', label: 'All work' },
  ...disciplines.map(({ href, short }) => ({ href, label: short })),
  { href: '/photography', label: 'Photo' },
  { href: '/about', label: 'About' },
]

// These have no contact section of their own
const legalPages = ['/privacy', '/terms', '/accessibility']

export default function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <nav
      aria-label="Main"
      className={cn('fixed inset-x-0 top-0 z-50 transition-colors duration-300', (scrolled || open) && 'bg-background')}
    >
      <div className="page-gutter flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Elias Zugon, home" className="-ml-2 block p-2">
          {/* The logo file is white; invert it for light grounds */}
          <img src="/icons/eliaszugon.png" alt="" className="h-9 w-auto invert" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className="flex h-11 items-center px-3 font-semibold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={legalPages.includes(pathname) ? '/#contact' : '#contact'} onClick={() => setOpen(false)} className="button !min-h-11 !px-5">
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center lg:hidden"
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>

      {open && (
        <ul id="mobile-menu" className="page-gutter flex h-[calc(100dvh-4rem)] flex-col justify-center gap-1 overflow-y-auto bg-background pb-10 lg:hidden">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? 'page' : undefined}
                className="wordmark block py-1.5 text-[clamp(2rem,10vw,3.5rem)] decoration-4 underline-offset-8 aria-[current=page]:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
