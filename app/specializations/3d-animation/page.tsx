import type { Metadata } from 'next'
import DisciplinePage from '@/components/discipline-page'

export const metadata: Metadata = {
  title: '3D Animation',
  description: 'Product, logo and short-form 3D animation by Elias Zugon.',
  alternates: { canonical: '/specializations/3d-animation' },
}

export default function Page() {
  return <DisciplinePage slug="3d-animation" />
}
