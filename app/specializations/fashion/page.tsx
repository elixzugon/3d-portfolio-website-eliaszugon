import type { Metadata } from 'next'
import DisciplinePage from '@/components/discipline-page'

export const metadata: Metadata = {
  title: '3D Fashion Design',
  description: 'Digital garments, runways and fashion films by Elias Zugon.',
  alternates: { canonical: '/specializations/fashion' },
}

export default function Page() {
  return <DisciplinePage slug="fashion" />
}
