import Link from 'next/link'

import { PreviewMedia } from '@/components/work-grid'
import { disciplines, workById, workIn } from '@/lib/work'

const panels = [
  ...disciplines.map(d => ({
    href: d.href,
    name: d.name,
    field: d.field,
    count: `${workIn(d.slug).length} pieces`,
    cover: workById(d.cover)!,
  })),
  {
    href: '/photography',
    name: 'Photography',
    field: '#e9e9ec',
    count: '14 photographs',
    cover: {
      id: 'photo-cover', title: 'Photography', note: '', disciplines: [], ratio: 1,
      poster: '/photography/web/pic14.webp',
    },
  },
]

/** Six doors into the work. The one under the cursor opens wider. */
export default function DisciplinePanels() {
  return (
    <ul className="flex flex-col gap-2 lg:h-[34rem] lg:flex-row">
      {panels.map(panel => (
        <li
          key={panel.href}
          className="min-w-0 transition-[flex-grow] duration-500 ease-out lg:flex-1 lg:focus-within:grow-[2.4] lg:hover:grow-[2.4]"
        >
          <Link
            href={panel.href}
            className="group flex h-28 overflow-hidden rounded-md lg:h-full lg:flex-col"
            style={{ backgroundColor: panel.field }}
          >
            <span className="flex flex-1 flex-col justify-center px-5 lg:h-32 lg:flex-none lg:justify-start lg:p-4">
              <span className="text-2xl font-extrabold leading-tight lg:text-xl">{panel.name}</span>
              <span className="mt-1 whitespace-nowrap">{panel.count}</span>
            </span>
            <span className="relative block w-2/5 overflow-hidden lg:w-full lg:flex-1">
              <PreviewMedia item={panel.cover} className="absolute inset-0" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
