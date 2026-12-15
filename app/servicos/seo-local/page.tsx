import type { Metadata } from 'next'
import { ServicePageLayout } from '@/components/layout/ServicePageLayout'

export const metadata: Metadata = {
  title: 'SEO Local e Google Maps — Apareça nas Buscas Perto de Mim',
  description:
    'Coloque sua empresa no Top 3 do Google Maps e nas buscas locais da sua cidade. Estratégia completa de Perfil da Empresa no Google e páginas regionais.',
  alternates: { canonical: 'https://www.autobotia.com.br/servicos/seo-local' },
  openGraph: {
    title: 'SEO Local e Google Maps | Autobotia',
    description:
      'Quando pesquisam seu serviço perto de casa, é a sua empresa que aparece no mapa e recebe ligações.',
    url: 'https://www.autobotia.com.br/servicos/seo-local',
    images: [{ url: '/assets/servicos/seo-local-hero.png', width: 1200, height: 630, alt: 'SEO Local e Google Maps Autobotia' }],
  },
}

const features = [
  { title: 'Otimização Completa do Google Maps', desc: 'Configuramos categorias, serviços, descrição, fotos geotagueadas e postagens estratégicas no Perfil da Empresa no Google para disputar o Top 3 local.' },
  { title: 'Páginas por Bairro e Cidade', desc: 'Criamos páginas locais otimizadas no seu site para cada região que você atende, capturando pesquisas com alta intenção de compra.' },
  { title: 'Consistência de Dados (NAP)', desc: 'Padronizamos nome, endereço, telefone e horários em toda a web, reforçando os sinais de confiança que o algoritmo local do Google exige.' },
  { title: 'Estratégia para Mais Avaliações 5 Estrelas', desc: 'Estruturamos um fluxo simples e ético para incentivar clientes satisfeitos a deixarem avaliações com palavras-chave relevantes.' },
  { title: 'Dados Estruturados LocalBusiness', desc: 'Implementamos Schema.org de negócio local no seu site para o Google validar exatamente onde você atua e quais serviços oferece.' },
  { title: 'Relatório Mensal de Cliques e Ligações', desc: 'Você acompanha quantas pessoas encontraram sua ficha no mapa, traçaram rota, visitaram o site e clicaram no WhatsApp.' },
]

const faqs = [
  {
    q: 'Em quanto tempo minha empresa começa a subir no Google Maps?',
    a: 'Os primeiros ganhos de visualizações e cliques costumam aparecer entre 30 e 60 dias após a otimização completa do Perfil da Empresa no Google e do site, variando conforme a concorrência da sua cidade.',
  },
  {
    q: 'Preciso ter um endereço físico aberto ao público para fazer SEO Local?',
    a: 'Não necessariamente. Empresas que atendem na casa ou sede do cliente (como técnicos, advogados, consultores e distribuidoras) podem configurar área de cobertura por cidade e bairros no Google.',
  },
  {
    q: 'Ter apenas a ficha no Google Meu Negócio já basta?',
    a: 'Não. O Google cruza a ficha do Maps com a autoridade e relevância do seu site oficial. Quando você combina ficha otimizada + site rápido com páginas locais, supera rapidamente concorrentes que só têm ficha básica.',
  },
]

export default function SeoLocalPage() {
  return (
    <ServicePageLayout
      slug="seo-local"
      serviceType="SEO Local e Otimização de Google Maps"
      label="Google Maps e SEO Local"
      title="QUANDO PESQUISAM"
      titleMuted='"PERTO DE MIM", VOCÊ APARECE'
      description="O cliente pegou o celular, digitou o serviço que precisa e achou seu concorrente no mapa. Com nossa estratégia de SEO Local, quem recebe a ligação e a mensagem no WhatsApp é você."
      features={features}
      faqs={faqs}
      iconName="MapPin"
      ctaText="Quero aparecer no Maps"
      whatsappMessage="Oi, quero um orçamento grátis para aparecer no Google Maps (SEO Local)"
      heroImage="/assets/servicos/seo-local-hero.png"
      heroImageAlt="Estratégia de SEO Local e posicionamento no Google Maps pela Autobotia"
    />
  )
}
