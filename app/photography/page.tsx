import type { Metadata } from 'next'
import ContactForm from '@/components/contact-form'
import Footer from '@/components/footer'
import PageHeader from '@/components/page-header'
import WorkGrid from '@/components/work-grid'
import type { WorkItem } from '@/lib/work'

export const metadata: Metadata = {
  title: 'Photography',
  description: 'Portrait, fashion and nightlife photography by Elias Zugon.',
  alternates: { canonical: '/photography' },
}

// [file, width / height, title, note]
const shots: [string, number, string, string][] = [
  ['pic8', 3 / 4, 'White coat, red thread', 'Fashion editorial'],
  ['pic1', 3 / 2, 'Dancer on the shore', 'Movement'],
  ['pic7', 2 / 3, 'Paper floor', 'Fashion editorial'],
  ['pic3', 3 / 2, 'Violet room', 'Nightlife'],
  ['pic6', 4 / 5, 'Hat among flowers', 'Portrait'],
  ['pic5', 4 / 5, 'Leaf shadows', 'Portrait'],
  ['pic11', 1, 'Double portrait', 'Portrait'],
  ['pic2', 3 / 2, 'Red flannel', 'Nightlife'],
  ['pic9', 2 / 3, 'Martini', 'Fashion editorial'],
  ['pic10', 3 / 4, 'On the stairs', 'Fashion editorial'],
  ['pic15', 3 / 4, 'Hands on the mixer', 'Nightlife'],
  ['pic4', 4 / 3, 'Light trails', 'Nightlife'],
  ['pic13', 4 / 3, 'Brick wall set', 'Nightlife'],
  ['pic14', 1, 'Between tracks', 'Nightlife'],
]

const photos: WorkItem[] = shots.map(([file, ratio, title, note]) => ({
  id: file,
  title,
  note,
  ratio,
  disciplines: [],
  poster: `/photography/web/${file}.webp`,
}))

const services = [
  ['Studio', 'Controlled lighting for portraits, fashion campaigns and product hero shots.'],
  ['Weddings', 'Editorial storytelling for modern couples.'],
  ['Product', 'Clean, tactile images that show materials, finishes and craft.'],
  ['Video', 'Short fashion films and motion portraits.'],
]

export default function PhotographyPage() {
  return (
    <main>
      <PageHeader title="Photography" intro="Portraits, fashion editorials and nights out, with colour doing half the talking." field="#e9e9ec" />
      <section className="page-gutter py-12 sm:py-16">
        <WorkGrid items={photos} />
      </section>
      <section className="page-gutter pb-16 sm:pb-24">
        <h2 className="section-title mb-8">Sessions</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([name, text]) => (
            <li key={name} className="border-t-2 border-foreground py-6">
              <h3 className="text-2xl font-extrabold">{name}</h3>
              <p className="mt-2 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <ContactForm title="Book a session" description="Share your vision, the mood and your dates." field="#e9e9ec" />
      <Footer />
    </main>
  )
}
