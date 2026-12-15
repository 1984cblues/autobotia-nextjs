import type { Metadata } from 'next'
import { ServicePageLayout } from '@/components/layout/ServicePageLayout'

export const metadata: Metadata = {
  title: 'AEO — Seja a Resposta Destaque Número 1 do Google',
  description:
    'Answer Engine Optimization (AEO): estruture seu site com dados Schema.org e respostas diretas para conquistar Featured Snippets, AI Overviews e buscas por voz.',
  alternates: { canonical: 'https://www.autobotia.com.br/servicos/aeo' },
  openGraph: {
    title: 'AEO — Resposta Número 1 do Google | Autobotia',
    description:
      'Conquiste os blocos de resposta imediata, "As pessoas também perguntam" e AI Overviews do Google.',
    url: 'https://www.autobotia.com.br/servicos/aeo',
    images: [{ url: '/assets/servicos/aeo-hero.png', width: 1200, height: 630, alt: 'Answer Engine Optimization AEO Autobotia' }],
  },
}

const features = [
  { title: 'Posição Zero (Featured Snippets)', desc: 'Formatamos respostas objetivas e escaneáveis para disputar a caixa em destaque no topo do Google, acima dos links tradicionais.' },
  { title: 'Google AI Overviews', desc: 'Adaptamos a arquitetura de conteúdo para ser escolhida como referência nos resumos gerados por inteligência artificial do Google.' },
  { title: 'FAQ Estruturado com Schema.org', desc: 'Criamos seções de perguntas e respostas com marcação JSON-LD validada, aumentando espaço visual e taxa de cliques.' },
  { title: '"As Pessoas Também Perguntam"', desc: 'Mapeamos as dúvidas exatas dos seus compradores e criamos blocos dedicados para dominar as perguntas relacionadas.' },
  { title: 'Otimização para Busca por Voz', desc: 'Textos em linguagem natural prontos para serem lidos por assistentes de voz como Google Assistente e Siri.' },
  { title: 'Painel de Autoridade da Marca', desc: 'Fortalecemos os dados estruturados da sua empresa para aumentar confiança e reconhecimento imediato na busca.' },
]

const faqs = [
  {
    q: 'O que é AEO (Answer Engine Optimization)?',
    a: 'AEO é a técnica de estruturar páginas e dados para responder perguntas específicas de forma tão clara e confiável que o Google exibe o seu conteúdo diretamente no bloco de resposta rápida (Posição Zero) e nos AI Overviews.',
  },
  {
    q: 'Qual a diferença entre AEO e GEO?',
    a: 'O AEO foca em conquistar respostas diretas dentro dos mecanismos de busca (como Featured Snippets, People Also Ask e busca por voz), enquanto o GEO foca em ser citado em conversas de IAs generativas como ChatGPT e Perplexity. Aplicamos ambos em conjunto.',
  },
  {
    q: 'Se o Google mostra a resposta direto, ainda vale a pena aparecer ali?',
    a: 'Sim! Pesquisas de contratação geram autoridade imediata para quem é citado no topo. Quem aparece como a fonte oficial recebe cliques muito mais qualificados e fecha mais orçamentos.',
  },
]

export default function AeoPage() {
  return (
    <ServicePageLayout
      slug="aeo"
      serviceType="Answer Engine Optimization (AEO)"
      label="Respostas do Google (AEO)"
      title="SEJA A RESPOSTA"
      titleMuted="NÚMERO 1 DO GOOGLE"
      description="Quando alguém pergunta algo no Google e aparece aquela resposta em destaque logo no topo, sua empresa pode ser a fonte citada — gerando autoridade imediata."
      features={features}
      faqs={faqs}
      iconName="Search"
      ctaText="Quero ser a resposta do Google"
      whatsappMessage="Oi, quero um orçamento grátis para aparecer nas respostas destaque do Google (AEO)"
      heroImage="/assets/servicos/aeo-hero.png"
      heroImageAlt="Answer Engine Optimization para respostas destaque do Google pela Autobotia"
    />
  )
}
