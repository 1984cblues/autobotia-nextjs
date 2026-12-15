import type { Metadata } from 'next'
import { ServicePageLayout } from '@/components/layout/ServicePageLayout'

export const metadata: Metadata = {
  title: 'Criação de Site Profissional para Empresas',
  description:
    'Criamos sites profissionais ultra rápidos em Next.js, responsivos no celular e otimizados para aparecer no Google e gerar clientes no WhatsApp.',
  alternates: { canonical: 'https://www.autobotia.com.br/servicos/web-design' },
  openGraph: {
    title: 'Criação de Site Profissional para Empresas | Autobotia',
    description:
      'Site sob medida, veloz e pronto para ranquear no Google e converter visitantes em orçamentos no WhatsApp.',
    url: 'https://www.autobotia.com.br/servicos/web-design',
    images: [{ url: '/assets/servicos/web-design-hero.png', width: 1200, height: 630, alt: 'Criação de Site Profissional Autobotia' }],
  },
}

const features = [
  { title: 'Carrega em Menos de 1 Segundo', desc: 'Desenvolvemos com arquitetura moderna (Next.js) que atinge notas máximas no Google PageSpeed — mais velocidade significa mais contatos e melhor ranqueamento.' },
  { title: 'Textos Focados em Conversão', desc: 'Escrevemos cada título e chamada para transformar visitantes em conversas no WhatsApp, sem textos genéricos.' },
  { title: 'Perfeito no Celular (Mobile-First)', desc: 'Mais de 80% das buscas acontecem no smartphone. Seu site é desenhado primeiro para o celular e escala com precisão para desktop.' },
  { title: 'Já Sai Otimizado para o Google', desc: 'Entregamos com SEO técnico completo: sitemap, metadados, Schema.org, URLs limpas e velocidade otimizada desde o primeiro dia.' },
  { title: 'Seguro, Estável e Sem Plugins Pesados', desc: 'Nada de site travando ou quebrando com atualização de plugin. Sua vitrine digital funciona 24 horas por dia com certificado SSL.' },
  { title: 'Integração Direta com WhatsApp e IA', desc: 'Botões estratégicos, formulários inteligentes e opção de conectar nosso Chatbot com IA para atender leads automaticamente.' },
]

const faqs = [
  {
    q: 'Quanto tempo leva para o site profissional ficar pronto?',
    a: 'Sites institucionais e landing pages ficam prontos em média entre 7 e 15 dias úteis. Você acompanha cada etapa pelo WhatsApp e aprova o visual antes da publicação.',
  },
  {
    q: 'Por que criar um site profissional se eu já uso Instagram?',
    a: 'O Instagram alcança quem já segue você ou vê anúncios, enquanto o Google captura quem está pesquisando agora para contratar o seu serviço. Um site próprio gera autoridade e clientes todos os dias sem depender de algoritmo de rede social.',
  },
  {
    q: 'O site já vem preparado para aparecer no Google e no ChatGPT?',
    a: 'Sim. Todo site desenvolvido pela Autobotia já inclui SEO técnico on-page, dados estruturados (Schema.org), alta pontuação em Core Web Vitals e estrutura semântica legível tanto pelo Google quanto por IAs como ChatGPT e Gemini.',
  },
  {
    q: 'Vocês cuidam de domínio, hospedagem e manutenção?',
    a: 'Sim. Se você já tem domínio, nós configuramos tudo nele. Se ainda não tem, ajudamos a registrar e cuidamos da hospedagem rápida, SSL e suporte contínuo.',
  },
]

export default function WebDesignPage() {
  return (
    <ServicePageLayout
      slug="web-design"
      serviceType="Criação de Sites Profissionais e Web Design"
      label="Criação de Sites"
      title="SEU NEGÓCIO MERECE"
      titleMuted="UM SITE DE VERDADE"
      description="Você já perdeu clientes porque não tem site — ou porque o que tem parece lento e antigo. A gente cria seu site sob medida: bonito, ultra rápido e pronto para aparecer no Google."
      features={features}
      faqs={faqs}
      iconName="Monitor"
      ctaText="Pedir orçamento grátis"
      whatsappMessage="Oi, quero um orçamento grátis para criação de site profissional"
      heroImage="/assets/servicos/web-design-hero.png"
      heroImageAlt="Criação de site profissional responsivo e rápido pela Autobotia"
    />
  )
}
