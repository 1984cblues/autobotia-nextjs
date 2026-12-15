import type { Metadata } from 'next'
import { ServicePageLayout } from '@/components/layout/ServicePageLayout'

export const metadata: Metadata = {
  title: 'Otimização para IAs (GEO) — Apareça no ChatGPT e Gemini',
  description:
    'Generative Engine Optimization (GEO) para fazer sua empresa ser citada e recomendada pelo ChatGPT, Google Gemini e Perplexity quando clientes buscam seu serviço.',
  alternates: { canonical: 'https://www.autobotia.com.br/servicos/geo' },
  openGraph: {
    title: 'Otimização para IAs (GEO) — ChatGPT e Gemini | Autobotia',
    description:
      'Faça sua marca ser a resposta recomendada pelas principais inteligências artificiais.',
    url: 'https://www.autobotia.com.br/servicos/geo',
    images: [{ url: '/assets/servicos/geo-hero.png', width: 1200, height: 630, alt: 'Otimização para IAs GEO Autobotia' }],
  },
}

const features = [
  { title: 'Diagnóstico de Visibilidade em IAs', desc: 'Testamos como ChatGPT, Google Gemini e Perplexity respondem hoje sobre o seu segmento e se já citam sua empresa ou apenas seus concorrentes.' },
  { title: 'Conteúdo Citável por LLMs', desc: 'Estruturamos páginas claras, factuais e diretas com respostas completas — exatamente o formato que motores generativos escolhem como fonte.' },
  { title: 'Schema.org e Arquivo llms.txt', desc: 'Implementamos dados estruturados avançados e mapa semântico para que crawlers de IA entendam com precisão quem você é e o que vende.' },
  { title: 'Entidade de Marca Reconhecida', desc: 'Alinhamos os sinais da sua empresa em diretórios, site e perfis para consolidar sua marca como entidade confiável.' },
  { title: 'Liberação Técnica para AI Crawlers', desc: 'Configuramos robots.txt e renderização estática/SSR para que GPTBot, PerplexityBot e Google-Extended leiam todo seu conteúdo sem bloqueios.' },
  { title: 'Acompanhamento de Recomendações', desc: 'Monitoramos a evolução das menções da sua marca nas buscas generativas e ajustamos o conteúdo mensalmente.' },
]

const faqs = [
  {
    q: 'O que é GEO (Generative Engine Optimization)?',
    a: 'GEO é a otimização do seu site e da sua presença digital para que inteligências artificiais como ChatGPT, Google Gemini e Perplexity conheçam, confiem e recomendem a sua empresa quando um usuário pede indicações.',
  },
  {
    q: 'Minha empresa é pequena ou regional. Vale a pena investir em GEO agora?',
    a: 'Sim, especialmente agora. A maioria das empresas locais ainda não otimizou nada para busca por IA. Quem estrutura a marca primeiro domina as recomendações antes da concorrência acordar.',
  },
  {
    q: 'GEO substitui o SEO tradicional no Google?',
    a: 'Eles trabalham juntos. Uma base sólida de SEO técnico, conteúdo confiável e dados estruturados fortalece tanto o posicionamento clássico no Google quanto as citações no ChatGPT e no Google AI Overviews.',
  },
]

export default function GeoPage() {
  return (
    <ServicePageLayout
      slug="geo"
      serviceType="Generative Engine Optimization (GEO)"
      label="Otimização para IAs (GEO)"
      title="QUANDO PERGUNTAM"
      titleMuted="PRO CHATGPT, VOCÊ É A RESPOSTA"
      description="Cada vez mais clientes perguntam ao ChatGPT e ao Gemini qual empresa contratar. Estruturamos sua presença digital para sua marca ser a recomendação número 1."
      features={features}
      faqs={faqs}
      iconName="Brain"
      ctaText="Quero aparecer nas IAs"
      whatsappMessage="Oi, quero um orçamento grátis para minha empresa aparecer no ChatGPT e Gemini (GEO)"
      heroImage="/assets/servicos/geo-hero.png"
      heroImageAlt="Otimização para inteligências artificiais ChatGPT e Gemini pela Autobotia"
    />
  )
}
