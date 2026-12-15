import type { Metadata } from 'next'
import { HomeClient } from './HomeClient'

export const metadata: Metadata = {
  title: {
    absolute: 'Autobotia | Sites Profissionais, SEO, IA e Chatbot WhatsApp',
  },
  description:
    'Seu negócio precisa ser encontrado e atender rápido. Criamos sites profissionais, posicionamos sua marca no Google e no ChatGPT e automatizamos seu WhatsApp 24h com IA.',
  alternates: {
    canonical: 'https://www.autobotia.com.br',
  },
}

export default function HomePage() {
  return <HomeClient />
}
