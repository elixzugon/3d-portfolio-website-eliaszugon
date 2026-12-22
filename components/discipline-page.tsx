import ContactForm from '@/components/contact-form'
import Footer from '@/components/footer'
import PageHeader from '@/components/page-header'
import WorkGrid from '@/components/work-grid'
import { disciplines, workIn, type DisciplineSlug } from '@/lib/work'

export default function DisciplinePage({ slug }: { slug: DisciplineSlug }) {
  const discipline = disciplines.find(d => d.slug === slug)!

  return (
    <main>
      <PageHeader title={discipline.name} intro={discipline.intro} field={discipline.field} />
      <section className="page-gutter py-12 sm:py-16">
        <WorkGrid items={workIn(slug)} />
      </section>
      <ContactForm {...discipline.contact} field={discipline.field} />
      <Footer />
    </main>
  )
}
