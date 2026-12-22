'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'

import { disciplines, type DisciplineSlug, type WorkItem } from '@/lib/work'
import { cn } from '@/lib/utils'

const disciplineNames = (item: WorkItem) =>
  item.disciplines.map(slug => disciplines.find(d => d.slug === slug)?.name).join(', ')

/** Muted loop that only downloads and plays while it is on screen. */
export function PreviewMedia({ item, className }: { item: WorkItem; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.35 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [item.id])

  const classes = cn('absolute inset-0 h-full w-full', item.backdrop ? 'object-contain p-[12%]' : 'object-cover', className)

  return item.preview ? (
    <video ref={ref} src={item.preview} poster={item.poster} muted loop playsInline preload="none" aria-hidden className={classes} />
  ) : (
    <img src={item.poster} alt="" loading="lazy" decoding="async" className={classes} />
  )
}

function Viewer({ items, index, onIndex }: { items: WorkItem[]; index: number | null; onIndex: (i: number | null) => void }) {
  const item = index === null ? null : items[index]
  const step = useCallback(
    (by: number) => index !== null && onIndex((index + by + items.length) % items.length),
    [index, items.length, onIndex]
  )

  const arrow = 'grid size-12 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white hover:text-black'

  return (
    <Dialog.Root open={item !== null} onOpenChange={open => !open && onIndex(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#0e0e12]" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={event => {
            // Arrow keys belong to the player while it has focus.
            if (event.target instanceof HTMLVideoElement) return
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
          }}
          className="fixed inset-0 z-[60] flex flex-col text-white outline-none"
        >
          {item && (
            <>
              <div className="flex min-h-0 flex-1 items-center justify-center p-4 pt-20 sm:px-24 sm:pt-8" style={{ containerType: 'size' }}>
                <div
                  key={item.id}
                  className="overflow-hidden rounded-md"
                  style={{
                    aspectRatio: item.ratio,
                    width: `min(100cqw, ${item.ratio * 100}cqh)`,
                    background: item.backdrop,
                  }}
                >
                  {item.video ? (
                    <video src={item.video} poster={item.poster} controls autoPlay playsInline className="h-full w-full object-contain" />
                  ) : item.youtube ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`}
                      title={item.title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <img src={item.poster} alt={item.title} className="h-full w-full object-contain" />
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 sm:px-8 sm:pb-6">
                <div className="min-w-0 flex-1">
                  <Dialog.Title className="text-lg font-bold sm:text-xl">{item.title}</Dialog.Title>
                  <p className="text-sm text-white/75 sm:text-base">{item.note}</p>
                </div>
                <button type="button" onClick={() => step(-1)} aria-label="Previous piece" className={arrow}>
                  <ChevronLeft className="size-6" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next piece" className={arrow}>
                  <ChevronRight className="size-6" />
                </button>
              </div>
              <Dialog.Close aria-label="Close" className={cn(arrow, 'absolute right-4 top-4 sm:right-8 sm:top-6')}>
                <X className="size-6" />
              </Dialog.Close>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

/**
 * Justified rows: each card grows in proportion to its aspect ratio, so vertical
 * reels, 16:9 films and panoramas share a row height and nothing gets cropped.
 */
export default function WorkGrid({ items, filterable = false }: { items: WorkItem[]; filterable?: boolean }) {
  const [filter, setFilter] = useState<DisciplineSlug | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)

  const shown = useMemo(
    () => (filter === 'all' ? items : items.filter(item => item.disciplines.includes(filter))),
    [filter, items]
  )

  return (
    <div>
      {filterable && (
        <div role="group" aria-label="Filter by discipline" className="mb-8 flex flex-wrap gap-2">
          {[{ slug: 'all' as const, name: 'Everything' }, ...disciplines].map(({ slug, name }) => (
            <button
              key={slug}
              type="button"
              aria-pressed={filter === slug}
              onClick={() => setFilter(slug)}
              className={cn(
                'min-h-11 rounded-full border-2 border-foreground px-4 font-semibold transition-colors',
                filter === slug ? 'bg-foreground text-background' : 'hover:bg-foreground/10'
              )}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <ul className="flex flex-wrap gap-x-3 gap-y-7 [--row:270px] sm:gap-x-4 lg:[--row:360px]">
        {shown.map((item, index) => (
          <li
            key={item.id}
            className="work-card min-w-0"
            style={{
              flexGrow: item.ratio,
              flexBasis: `calc(var(--row) * ${item.ratio})`,
              maxWidth: `min(100%, calc(var(--row) * ${item.ratio * 1.5}))`,
            }}
          >
            <button type="button" onClick={() => setOpen(index)} className="group block w-full text-left">
              <span
                className="relative block min-h-28 w-full overflow-hidden rounded-md bg-muted"
                style={{ aspectRatio: item.ratio, background: item.backdrop }}
              >
                <PreviewMedia item={item} className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                {(item.video || item.youtube) && (
                  <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-[#0e0e12] text-white transition-transform duration-300 group-hover:scale-125">
                    <Play className="size-4 translate-x-px fill-current" />
                  </span>
                )}
              </span>
              <span className="mt-3 block font-bold leading-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                {item.title}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{disciplineNames(item) || item.note}</span>
            </button>
          </li>
        ))}
        {/* Keeps the last row from stretching */}
        <li aria-hidden className="h-0 grow-[1000] basis-0" />
      </ul>

      <Viewer items={shown} index={open} onIndex={setOpen} />
    </div>
  )
}
