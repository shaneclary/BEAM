import type { Metadata } from 'next'
import { EntrepreneurialInstitute } from '@/components/EntrepreneurialInstitute'

export const metadata: Metadata = {
  title: 'The Entrepreneurial Institute | BEAM',
  description:
    'A year-long, applied business education built around real ventures. Begin Day One of The Entrepreneurial Institute.',
  openGraph: {
    title: 'The Entrepreneurial Institute | BEAM',
    description:
      'Build with clarity. Lead with judgment. Start the Entrepreneurial Foundation on Day One.',
    type: 'website',
  },
}

export default function AcademyPage() {
  return <EntrepreneurialInstitute />
}
