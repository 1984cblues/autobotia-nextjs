import { Metadata } from 'next'
import CaseStudiesClient from './CaseStudiesClient'

export const metadata: Metadata = {
  title: 'Estudos de Caso e Resultados Reais',
  description:
    'Descubra como ajudamos negócios que estavam começando do zero a dominarem as buscas do Google, Google Maps e IAs e se tornarem referência na sua região.',
  alternates: {
    canonical: 'https://www.autobotia.com.br/estudos-de-caso',
  },
  openGraph: {
    title: 'Estudos de Caso e Resultados Reais | Autobotia',
    description:
      'Veja como transformamos negócios locais e B2B em referências no Google, Google Maps e ChatGPT.',
    url: 'https://www.autobotia.com.br/estudos-de-caso',
  },
}

export default function CaseStudiesPage() {
  return <CaseStudiesClient />
}
