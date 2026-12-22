import type { Metadata } from 'next'
import DisciplinePage from '@/components/discipline-page'

export const metadata: Metadata = {
  title: 'Motion Graphics',
  description: 'Campaign reels, event promos and brand animation by Elias Zugon.',
  alternates: { canonical: '/motion-graphics' },
}

export default function Page() {
  return <DisciplinePage slug="motion" />
}
