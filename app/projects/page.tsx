import type { Metadata } from 'next'
import ContactForm from '@/components/contact-form'
import Footer from '@/components/footer'
import PageHeader from '@/components/page-header'
import WorkGrid from '@/components/work-grid'
import { work } from '@/lib/work'

export const metadata: Metadata = {
  title: 'All Work',
  description: '3D fashion, animation, motion graphics, augmented reality and video by Elias Zugon.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader title="All work" intro="Fashion, animation, motion, AR and video in one place. Pick a piece to play it with sound." field="#6cc5f2" />
      <section className="page-gutter py-10 sm:py-14">
        <WorkGrid items={work} filterable />
      </section>
      <ContactForm field="#6cc5f2" />
      <Footer />
    </main>
  )
}
