import { Metadata } from 'next'
import { SimuladorClient } from './SimuladorClient'

export const metadata: Metadata = {
  title: 'Simulador de Projeto — Descubra Como Atrair Mais Clientes',
  description:
    'Responda 3 perguntas rápidas e receba um orçamento grátis para site profissional, SEO, ChatGPT ou Chatbot com IA no WhatsApp.',
  alternates: {
    canonical: 'https://www.autobotia.com.br/simulador',
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function SimuladorPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-bg)' }}>
      <SimuladorClient />
    </div>
  )
}
