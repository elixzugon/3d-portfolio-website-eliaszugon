import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import ContactForm from '@/components/contact-form'
import DisciplinePanels from '@/components/discipline-panels'
import Footer from '@/components/footer'
import GarmentHero from '@/components/garment-hero'
import InteractiveAssetShowcase from '@/components/interactive-asset-showcase'
import WorkGrid from '@/components/work-grid'
import { featured } from '@/lib/work'

export default function Home() {
  return (
    <main>
      <GarmentHero />

      <section className="page-gutter py-16 sm:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title">Selected work</h2>
          <Link href="/projects" className="button">
            See all work <ArrowRight className="size-5" />
          </Link>
        </div>
        <WorkGrid items={featured} />
      </section>

      <section className="page-gutter pb-16 sm:pb-24">
        <h2 className="section-title mb-10">What I make</h2>
        <DisciplinePanels />
      </section>

      <InteractiveAssetShowcase />

      <section className="grid bg-[#ffa8d0] md:grid-cols-2">
        <img
          src="/aboutme/yo.webp"
          alt="Elias Zugon"
          loading="lazy"
          className="h-full max-h-[44rem] min-h-[22rem] w-full object-cover object-[50%_25%]"
        />
        <div className="page-gutter flex flex-col justify-center gap-6 py-14">
          <h2 className="section-title">Ten years of making images move</h2>
          <p className="max-w-[34rem] text-lg leading-relaxed">
            I am a video specialist, 3D animator and motion designer, and co-founder of Cosmic Factory. In 2024 we
            presented Funtasia at Costa Rica Fashion Week, the first digital runway in the country.
          </p>
          <Link href="/about" className="button self-start">
            More about me <ArrowRight className="size-5" />
          </Link>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  )
}
