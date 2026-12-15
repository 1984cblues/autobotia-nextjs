import Link from 'next/link'

const relatedServices = [
  { href: '/servicos/chatbot-whatsapp', title: 'Chatbot IA WhatsApp', desc: 'Atendimento e vendas 24h' },
  { href: '/servicos/web-design', title: 'Criação de Site', desc: 'Site profissional e veloz' },
  { href: '/servicos/seo-local', title: 'Google Maps', desc: 'Para negócios locais' },
  { href: '/servicos/seo', title: 'SEO & Blog', desc: 'Tráfego orgânico contínuo' },
  { href: '/servicos/geo', title: 'Otimização IA (GEO)', desc: 'Apareça no ChatGPT' },
  { href: '/servicos/aeo', title: 'Respostas Google (AEO)', desc: 'Posição zero nas buscas' },
]

export default function ServicosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}

      {/* Internal Linking Section */}
      <section style={{ padding: '4rem 1rem', background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '1080px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--color-text)' }}>
            Conheça Nossos Outros Serviços
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            {relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="service-link"
                style={{
                  padding: '1.5rem 1.25rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: 'var(--color-text)',
                  transition: 'border-color 0.2s',
                }}
              >
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem' }}>{service.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
