import type { Metadata } from 'next'
import DisciplinePage from '@/components/discipline-page'

export const metadata: Metadata = {
  title: 'Augmented Reality',
  description: 'Digital garments and objects in real places by Elias Zugon.',
  alternates: { canonical: '/specializations/augmented-reality' },
}

export default function Page() {
  return <DisciplinePage slug="ar" />
}
