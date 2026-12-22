import Link from 'next/link'
import { disciplines } from '@/lib/work'

const social = [
  { href: 'https://www.instagram.com/eliaszugon/', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/eliaszugon/', label: 'LinkedIn' },
  { href: 'https://github.com/elixzugon', label: 'GitHub' },
  { href: 'mailto:elias.zuniga.bils@gmail.com', label: 'Email' },
]

const legal = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/accessibility', label: 'Accessibility' },
]

export default function Footer() {
  const item = 'inline-flex min-h-11 items-center decoration-2 underline-offset-4 hover:underline'

  return (
    <footer className="page-gutter bg-[#0e0e12] pb-8 pt-14 text-white">
      <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/icons/eliaszugon.png" alt="Elias Zugon" className="h-20 w-auto" />
          <p className="mt-4 text-white/75">San José, Costa Rica</p>
        </div>
        <ul className="text-lg font-semibold">
          {[...disciplines, { href: '/photography', name: 'Photography' }, { href: '/about', name: 'About' }].map(d => (
            <li key={d.href}><Link href={d.href} className={item}>{d.name}</Link></li>
          ))}
        </ul>
        <ul className="text-lg font-semibold">
          {social.map(s => (
            <li key={s.href}>
              <a href={s.href} className={item} {...(s.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-6 text-white/75">
        <p className="mr-auto">© {new Date().getFullYear()} Elias Zugon</p>
        {legal.map(l => <Link key={l.href} href={l.href} className={item}>{l.label}</Link>)}
      </div>
    </footer>
  )
}
