import type { Metadata } from 'next'
import { ServicePageLayout } from '@/components/layout/ServicePageLayout'

export const metadata: Metadata = {
  title: 'SEO e Tráfego Orgânico — Apareça no Google Sem Pagar por Clique',
  description:
    'Aumente o tráfego orgânico da sua empresa com SEO técnico, pesquisa de palavras-chave e artigos estratégicos que atraem clientes qualificados todo mês.',
  alternates: { canonical: 'https://www.autobotia.com.br/servicos/seo' },
  openGraph: {
    title: 'SEO e Tráfego Orgânico | Autobotia',
    description:
      'Construa um ativo de tráfego orgânico que gera leads qualificados no Google todos os meses.',
    url: 'https://www.autobotia.com.br/servicos/seo',
    images: [{ url: '/assets/servicos/seo-hero.png', width: 1200, height: 630, alt: 'SEO e Tráfego Orgânico Autobotia' }],
  },
}

const features = [
  { title: 'Pesquisa de Palavras-Chave de Compra', desc: 'Mapeamos exatamente o que seu cliente digita no Google quando está pronto para contratar, priorizando buscas com maior chance de conversão.' },
  { title: 'SEO Técnico e Core Web Vitals', desc: 'Corrigimos velocidade, canonicals, sitemaps, estrutura de headings e indexação no Search Console para o Google rastrear seu site sem barreiras.' },
  { title: 'Artigos e Páginas que Ranqueiam', desc: 'Produzimos conteúdo aprofundado em português que responde dúvidas reais do mercado e constrói autoridade temática.' },
  { title: 'Arquitetura de Links Internos', desc: 'Conectamos artigos, páginas de serviço e páginas locais para distribuir autoridade e guiar o leitor até o orçamento.' },
  { title: 'Autoridade e Menções Externas', desc: 'Fortalecemos os sinais de credibilidade da sua marca na web para vencer concorrentes estabelecidos.' },
  { title: 'Monitoramento em Search Console e GA4', desc: 'Acompanhamos impressões, cliques, posições e conversões reais para otimizar continuamente o retorno.' },
]

const faqs = [
  {
    q: 'Qual a diferença entre tráfego pago (Google Ads) e SEO (tráfego orgânico)?',
    a: 'No tráfego pago, você paga por cada clique e os contatos param no dia em que pausa o orçamento. No SEO, você constrói páginas e autoridade que continuam trazendo visitantes qualificados todos os meses com custo por lead cada vez menor.',
  },
  {
    q: 'Em quanto tempo o SEO gera resultados consistentes?',
    a: 'Correções técnicas e páginas de cauda longa costumam gerar ganhos nas primeiras 4 a 8 semanas. O crescimento composto mais forte em termos concorridos consolida entre 3 e 6 meses de trabalho contínuo.',
  },
  {
    q: 'Vocês já analisam o meu site atual antes de propor um plano?',
    a: 'Sim! Fazemos uma análise gratuita dos principais gargalos técnicos e oportunidades de palavras-chave do seu site antes de você fechar qualquer contrato.',
  },
]

export default function SeoPage() {
  return (
    <ServicePageLayout
      slug="seo"
      serviceType="Consultoria de SEO e Tráfego Orgânico"
      label="SEO e Tráfego Orgânico"
      title="APAREÇA NO GOOGLE"
      titleMuted="SEM PAGAR POR CLIQUE"
      description="Anúncio pago funciona enquanto você paga. SEO bem feito transforma seu site em um vendedor orgânico que atrai clientes qualificados mês após mês."
      features={features}
      faqs={faqs}
      iconName="BookOpen"
      ctaText="Quero mais tráfego orgânico"
      whatsappMessage="Oi, quero um orçamento grátis para aumentar meu tráfego orgânico com SEO"
      heroImage="/assets/servicos/seo-hero.png"
      heroImageAlt="Estratégia de SEO e crescimento de tráfego orgânico pela Autobotia"
    />
  )
}
