import type { Metadata } from 'next'
import DisciplinePage from '@/components/discipline-page'

export const metadata: Metadata = {
  title: 'Video Production',
  description: 'Reels, corporate films, podcasts and live sessions by Elias Zugon.',
  alternates: { canonical: '/video' },
}

export default function Page() {
  return <DisciplinePage slug="video" />
}
