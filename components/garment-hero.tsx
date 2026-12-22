'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { Spin } from '@/components/garment-stage'

const GarmentStage = dynamic(() => import('@/components/garment-stage'), { ssr: false })

const garments = [
  { name: 'Ramen set', image: '/garments/ramen.webp', model: '/models/web/blokejortsramencombo.glb', field: '#6cc5f2', facing: 0 },
  { name: 'Pomodoro dress', image: '/garments/pomodoro.webp', model: '/models/web/vestidopomodoro.glb', field: '#ffd42e', facing: 0 },
  { name: 'Winged look', image: '/garments/wings.webp', model: '/models/web/crfw13.glb', field: '#ff8a5c', facing: 0 },
  { name: 'Lechuga dress', image: '/garments/lechuga.webp', model: '/models/web/vestidolechuga.glb', field: '#ffa8d0', facing: 0 },
  { name: 'Bloke jersey', image: '/garments/bloke.webp', model: '/models/web/blokecambionum.glb', field: '#c9b4ff', facing: Math.PI },
]

const AUTOPLAY_MS = 7000

export default function GarmentHero() {
  const section = useRef<HTMLElement>(null)
  const spin = useRef<Spin>({ drag: 0, velocity: 0, held: false })
  const last = useRef({ x: 0, t: 0 })
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState<string | null>(null)
  const [visible, setVisible] = useState(true)
  const [touched, setTouched] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const garment = garments[index]
  const onReady = useCallback((model: string) => setReady(model), [])

  const show = useCallback((next: number) => {
    spin.current = { drag: 0, velocity: 0, held: false }
    setIndex(next)
  }, [])

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (section.current) observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  // Rotate through the rack until the visitor takes over.
  useEffect(() => {
    if (touched || !visible || reducedMotion || ready !== garment.model) return
    const timer = setTimeout(() => show((index + 1) % garments.length), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [garment.model, index, ready, reducedMotion, show, touched, visible])

  const grab = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    last.current = { x: event.clientX, t: performance.now() }
    spin.current.held = true
    spin.current.velocity = 0
    setTouched(true)
  }

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (!spin.current.held) return
    const now = performance.now()
    const turn = (event.clientX - last.current.x) * 0.011
    spin.current.drag += turn
    const speed = turn / Math.max((now - last.current.t) / 1000, 0.008)
    spin.current.velocity = Math.max(-5, Math.min(5, speed))
    last.current = { x: event.clientX, t: now }
  }

  const release = () => {
    spin.current.held = false
  }

  return (
    <section
      ref={section}
      className="relative flex h-[100svh] max-h-[1100px] min-h-[600px] flex-col overflow-hidden text-foreground transition-colors duration-700"
      style={{ backgroundColor: garment.field }}
    >
      <h1 className="wordmark page-gutter pointer-events-none absolute inset-x-0 top-20 flex justify-center gap-[0.22em] text-[13vw] lg:top-1/2 lg:-translate-y-[62%] lg:justify-between lg:text-[11.2vw]">
        {/* On wide screens the garment hangs in the gap between the two words */}
        <span>Elias</span> <span>Zugon</span>
      </h1>

      <div
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        className="absolute inset-x-0 bottom-[12.5rem] top-[calc(5rem+11vw)] cursor-grab touch-pan-y active:cursor-grabbing lg:-left-[7vw] lg:bottom-[4%] lg:top-16"
      >
        {/* Instant still, replaced by the live model once it has loaded */}
        <img
          key={garment.image}
          src={garment.image}
          alt={`${garment.name}, a digital garment`}
          draggable={false}
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-300',
            ready === garment.model && 'opacity-0'
          )}
        />
        <div className="absolute inset-0">
          <GarmentStage
            model={garment.model}
            facing={garment.facing}
            spin={spin}
            active={visible}
            reducedMotion={reducedMotion}
            onReady={onReady}
          />
        </div>
      </div>

      <div className="page-gutter pointer-events-none relative mt-auto flex flex-col gap-5 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
        <div className="pointer-events-auto max-w-[22rem]">
          <p className="text-lg font-semibold leading-snug sm:text-xl">
            3D garments, motion graphics and film from San José, Costa Rica.
          </p>
          <Link href="/projects" className="button mt-4 hidden sm:inline-flex">
            See all work <ArrowRight className="size-5" />
          </Link>
        </div>

        <div className="pointer-events-auto sm:text-right">
          <p className="mb-2 font-semibold" aria-live={touched ? 'polite' : 'off'}>
            {garment.name} <span className="font-normal">(drag to turn)</span>
          </p>
          <div className="flex gap-2 sm:justify-end" role="group" aria-label="Choose a garment">
            {garments.map((option, i) => (
              <button
                key={option.name}
                type="button"
                aria-label={option.name}
                aria-pressed={i === index}
                onClick={() => {
                  setTouched(true)
                  show(i)
                }}
                className={cn(
                  'h-16 w-14 rounded-md border-2 p-1 transition-colors',
                  i === index ? 'border-foreground bg-white' : 'border-transparent bg-white/45 hover:bg-white/80'
                )}
              >
                <img src={option.image} alt="" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
