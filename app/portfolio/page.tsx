import { Metadata } from 'next'
import PortfolioClient from './PortfolioClient'

export const metadata: Metadata = {
  title: 'Portfólio de Sites e Resultados',
  description:
    'Confira os projetos de criação de sites profissionais e estratégias de SEO, Google Maps e IA que entregamos para nossos clientes.',
  alternates: {
    canonical: 'https://www.autobotia.com.br/portfolio',
  },
  openGraph: {
    title: 'Portfólio de Sites e Resultados | Autobotia',
    description:
      'Projetos reais de criação de sites de alta conversão e visibilidade no Google.',
    url: 'https://www.autobotia.com.br/portfolio',
  },
}

export default function PortfolioPage() {
  return <PortfolioClient />
}
