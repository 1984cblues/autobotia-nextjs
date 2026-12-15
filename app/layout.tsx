import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FloatingCursor } from '@/components/ui/FloatingCursor'
import { NoiseBackground } from '@/components/ui/NoiseBackground'

import { ThemeProvider } from '@/components/blog/theme-provider'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.autobotia.com.br'),
  title: {
    default: 'Autobotia | Sites Profissionais, SEO, IA (GEO) e Chatbot WhatsApp',
    template: '%s | Autobotia',
  },
  description:
    'Criamos sites profissionais, posicionamos sua empresa no Google, Google Maps e ChatGPT (SEO/GEO) e automatizamos seu atendimento 24h com Chatbot com IA no WhatsApp.',
  keywords: [
    'criação de sites',
    'site profissional',
    'SEO',
    'SEO Local',
    'Google Meu Negócio',
    'GEO',
    'AEO',
    'visibilidade em IA',
    'aparecer no ChatGPT',
    'chatbot para WhatsApp',
    'chatbot com IA para WhatsApp',
    'automação de WhatsApp para empresas',
    'atendimento automático WhatsApp',
  ],
  authors: [{ name: 'Autobotia', url: 'https://www.autobotia.com.br' }],
  creator: 'Autobotia',
  publisher: 'Autobotia',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.autobotia.com.br',
    siteName: 'Autobotia',
    title: 'Autobotia | Sites Profissionais, SEO, IA e Chatbot para WhatsApp',
    description:
      'Da primeira página do Google às recomendações do ChatGPT e atendimento 24h com IA no WhatsApp.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Autobotia — Sites Profissionais, SEO, GEO e Chatbot com IA para WhatsApp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autobotia | Sites Profissionais, SEO, IA e Chatbot WhatsApp',
    description:
      'Especialistas em Criação de Sites, SEO Local, Otimização para IAs (GEO) e Chatbot com IA para WhatsApp.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: [
      'googlee129306cdf2e55db',
      '_fkpdRz9_vu85M-AXrjn-uqEnt0UshQ0tZYgD5Q_lhs',
    ],
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.autobotia.com.br/#organization',
      name: 'Autobotia',
      alternateName: 'Autobot IA',
      url: 'https://www.autobotia.com.br',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.autobotia.com.br/og-image.png',
        width: 1200,
        height: 630,
      },
      image: 'https://www.autobotia.com.br/og-image.png',
      description:
        'Agência digital especializada em criação de sites de alta performance, SEO, SEO Local (Google Maps), Otimização para IAs (GEO/AEO) e Chatbot com IA para WhatsApp.',
      telephone: '+55-11-92290-8507',
      email: 'contato@autobotia.com.br',
      areaServed: {
        '@type': 'Country',
        name: 'Brasil',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        addressCountry: 'BR',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+55-11-92290-8507',
        contactType: 'sales',
        availableLanguage: ['Portuguese'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços Digitais Autobotia',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Chatbot com IA para WhatsApp', url: 'https://www.autobotia.com.br/servicos/chatbot-whatsapp' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Criação de Sites Profissionais', url: 'https://www.autobotia.com.br/servicos/web-design' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO Local e Google Maps', url: 'https://www.autobotia.com.br/servicos/seo-local' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO e Conteúdo Orgânico', url: 'https://www.autobotia.com.br/servicos/seo' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Otimização para IAs (GEO)', url: 'https://www.autobotia.com.br/servicos/geo' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Answer Engine Optimization (AEO)', url: 'https://www.autobotia.com.br/servicos/aeo' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.autobotia.com.br/#website',
      url: 'https://www.autobotia.com.br',
      name: 'Autobotia',
      inLanguage: 'pt-BR',
      publisher: {
        '@id': 'https://www.autobotia.com.br/#organization',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1E40AF" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} forcedTheme="light">
          <NoiseBackground />
          <FloatingCursor />

          <a href="#main-content" className="skip-link" style={{ position:'absolute',left:'-9999px',top:'auto',width:1,height:1,overflow:'hidden' }}>
            Pular para o conteúdo principal
          </a>

          {/* WhatsApp floating button */}
          <a
            href="https://wa.me/5511922908507?text=Oi%2C%20vim%20pelo%20site%20da%20Autobotia%20e%20quero%20um%20or%C3%A7amento%20gr%C3%A1tis"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Falar no WhatsApp"
            style={{ position:'fixed', bottom:'1.75rem', right:'1.75rem', zIndex:999, width:'3.25rem', height:'3.25rem', borderRadius:'50%', background:'#25d366', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.4)' }}
          >
            <svg viewBox="0 0 24 24" fill="white" width="22" height="22" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.559 4.136 1.535 5.874L.057 23.215c-.074.297.099.596.396.669a.52.52 0 0 0 .124.015c.099 0 .198-.025.297-.074l5.541-1.461A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.808 9.808 0 0 1-5.021-1.374l-.36-.213-3.713.979.994-3.628-.235-.374A9.808 9.808 0 0 1 2.182 12C2.182 6.575 6.575 2.182 12 2.182S21.818 6.575 21.818 12 17.425 21.818 12 21.818z"/>
            </svg>
          </a>

          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
        <GoogleAnalytics />
      </body>
    </html>
  )
}
