import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { topCities, getCityBySlug } from '@/lib/data/cities';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Button } from '@/components/ui/Button';
import { GlowCard } from '@/components/ui/GlowCard';
import styles from './page.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const city = getCityBySlug(resolvedParams.slug);

  if (!city) {
    return { title: 'Página não encontrada' };
  }

  const pageUrl = `https://www.autobotia.com.br/c/${resolvedParams.slug}`;

  return {
    title: `Criação de Sites, SEO Local e Chatbot WhatsApp em ${city.cityName} (${city.stateAcronym})`,
    description: `Sites profissionais rápidos, Google Maps (SEO Local), visibilidade no ChatGPT e Chatbot com IA para WhatsApp para empresas em ${city.cityName} (${city.stateAcronym}). Orçamento grátis.`,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `Sites, SEO Local e Chatbot WhatsApp em ${city.cityName} | Autobotia`,
      description: `Atraia mais clientes em ${city.cityName} (${city.region}) no Google, no ChatGPT e atenda 24h pelo WhatsApp com IA.`,
      url: pageUrl,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `Autobotia em ${city.cityName} - ${city.stateAcronym}`,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return topCities.map((city) => ({
    slug: city.slug,
  }));
}

export default async function CityPage({ params }: Props) {
  const resolvedParams = await params;
  const city = getCityBySlug(resolvedParams.slug);

  if (!city) {
    notFound();
  }

  const pageUrl = `https://www.autobotia.com.br/c/${city.slug}`;
  const waHref = `https://wa.me/5511922908507?text=${encodeURIComponent(
    `Oi, sou de ${city.cityName} (${city.stateAcronym}) e quero um orçamento grátis para meu negócio`
  )}`;

  const localFaqs = [
    {
      q: `A Autobotia atende empresas de ${city.cityName} (${city.stateAcronym})?`,
      a: `Sim! Atendemos empresas em ${city.cityName}, em toda a região de ${city.region} e em todo o Brasil de forma 100% online, com acompanhamento direto pelo WhatsApp e estratégias personalizadas para os bairros e polos comerciais locais como ${city.keyDistricts.join(', ')}.`,
    },
    {
      q: `Em quanto tempo minha empresa começa a aparecer no Google Maps em ${city.cityName}?`,
      a: `Seu site profissional já é entregue otimizado para buscas locais em ${city.cityName}. Com a otimização completa do Perfil da Empresa no Google e páginas locais, os primeiros ganhos de visibilidade e contatos costumam surgir entre 30 e 60 dias.`,
    },
    {
      q: `Posso unir site, SEO Local e Chatbot com IA no WhatsApp?`,
      a: `Sim, essa é a combinação mais forte para empresas em ${city.cityName}: o site e o SEO atraem clientes prontos para comprar no Google e no ChatGPT, e o Chatbot com IA no WhatsApp responde cada contato em menos de 5 segundos, 24 horas por dia.`,
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        serviceType: 'Criação de Sites, SEO Local, GEO e Chatbot com IA para WhatsApp',
        provider: {
          '@id': 'https://www.autobotia.com.br/#organization',
        },
        name: `Criação de Sites, SEO Local e Chatbot WhatsApp em ${city.cityName} - ${city.stateAcronym}`,
        description: `Desenvolvimento de sites profissionais, otimização para Google Maps, ChatGPT (GEO) e Chatbot com IA para WhatsApp em ${city.cityName}.`,
        url: pageUrl,
        areaServed: {
          '@type': 'City',
          name: city.cityName,
        },
        serviceArea: {
          '@type': 'GeoCircle',
          geoMidpoint: {
            '@type': 'GeoCoordinates',
            latitude: city.lat,
            longitude: city.lng,
          },
          geoRadius: '50000',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: localFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.autobotia.com.br' },
          { '@type': 'ListItem', position: 2, name: `${city.cityName} (${city.stateAcronym})`, item: pageUrl },
        ],
      },
    ],
  };

  const localServices = [
    {
      title: `Criação de Site em ${city.cityName}`,
      desc: 'Site ultra rápido em Next.js, pensado para celular e estruturado para transformar buscas locais em orçamentos no WhatsApp.',
      href: '/servicos/web-design',
    },
    {
      title: `Google Maps e SEO Local`,
      desc: `Posicionamos sua empresa para buscas "perto de mim" nos principais polos de ${city.cityName}, como ${city.keyDistricts[0]} e ${city.keyDistricts[1]}.`,
      href: '/servicos/seo-local',
    },
    {
      title: 'Chatbot com IA para WhatsApp',
      desc: 'Atendimento automático 24h com IA humanizada que responde em segundos, qualifica o lead e agenda clientes mesmo fora do horário comercial.',
      href: '/servicos/chatbot-whatsapp',
    },
    {
      title: 'Aparecer no ChatGPT (GEO)',
      desc: `Fazemos sua marca ser recomendada quando moradores e empresas de ${city.cityName} pedem indicações no ChatGPT e Google Gemini.`,
      href: '/servicos/geo',
    },
  ];

  return (
    <div className={styles.cityPage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className={styles.cityHero}>
        <div className="container text-center">
          <SectionWrapper animation="fade-up">
            <span className="section-label">
              {city.region} · {city.cityName} ({city.stateAcronym})
            </span>
            <h1 className={styles.heroTitle}>
              Sites, SEO Local e Chatbot WhatsApp em{' '}
              <span className="text-highlight">{city.cityName}</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Ajudamos empresas e profissionais de {city.cityName} ({city.populationInfo}) a aparecerem
              no topo do Google, serem recomendados no ChatGPT e responderem clientes 24h no WhatsApp.
            </p>

            <div className={styles.ctaRow}>
              <Button size="lg" variant="primary" href={waHref} target="_blank">
                Pedir orçamento grátis no WhatsApp
              </Button>
              <Button size="lg" variant="outline" href="/simulador">
                Simular meu projeto
              </Button>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* LOCAL CONTEXT & DISTRICTS */}
      <section className={styles.contextSection}>
        <div className="container">
          <div className={styles.contextBox}>
            <span className="section-label">Cenário Digital Local</span>
            <h2 className={styles.sectionHeading}>
              Por que investir em tráfego orgânico e IA em {city.cityName}?
            </h2>
            <p className={styles.contextText}>{city.localContext}</p>
            <div className={styles.districtsWrap}>
              <span className={styles.districtsLabel}>Regiões e polos estratégicos atendidos:</span>
              <div className={styles.districtTags}>
                {city.keyDistricts.map((district) => (
                  <span key={district} className={styles.districtTag}>
                    {district}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES IN THIS CITY */}
      <section className={styles.localMarket}>
        <div className="container">
          <SectionWrapper animation="fade-up" className="text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">Soluções Completas</span>
            <h2 className={styles.sectionHeading}>
              Como colocamos sua empresa na frente em {city.cityName}
            </h2>
          </SectionWrapper>

          <div className={styles.servicesGrid}>
            {localServices.map((srv) => (
              <Link key={srv.href} href={srv.href} className={styles.serviceCard}>
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
                <span className={styles.serviceCardCta}>Conhecer serviço →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MARKET SECTORS */}
      <section className={styles.localMarket}>
        <div className="container">
          <SectionWrapper animation="fade-up" className="text-center" style={{ marginBottom: '3rem' }}>
            <h2 className={styles.sectionHeading}>
              Setores que mais geram clientes online em {city.cityName}
            </h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: 620, margin: '0.75rem auto 0' }}>
              Desenvolvemos sites, SEO Local e automação de WhatsApp sob medida para os segmentos mais fortes de {city.cityName}.
            </p>
          </SectionWrapper>

          <div className={styles.sectorsGrid}>
            {city.mainSectors.map((sector, idx) => (
              <SectionWrapper animation="scale" delay={idx * 80} key={idx}>
                <GlowCard
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  }
                  title={sector}
                  description={`Estratégias de busca orgânica, Google Maps e atendimento rápido no WhatsApp para empresas de ${sector.toLowerCase()} em ${city.cityName}.`}
                />
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ LOCAL */}
      <section className={styles.faqSection}>
        <div className="container">
          <SectionWrapper animation="fade-up" className="text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">Dúvidas Frequentes</span>
            <h2 className={styles.sectionHeading}>Perguntas sobre atendimento em {city.cityName}</h2>
          </SectionWrapper>

          <div className={styles.faqList}>
            {localFaqs.map((faq, idx) => (
              <div key={idx} className={styles.faqItem}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Button size="lg" variant="primary" href={waHref} target="_blank">
              Solicitar Orçamento Grátis em {city.cityName}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
