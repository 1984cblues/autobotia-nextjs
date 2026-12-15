'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  GitBranch,
  MessageSquare,
  RefreshCw,
  Scale,
  Stethoscope,
  UserCheck,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { AccordionItem } from '@/components/ui/AccordionItem'
import { WhatsAppBotDemo } from '@/components/ui/WhatsAppBotDemo'
import styles from './chatbot-whatsapp.module.css'

export interface ChatbotFaqItem {
  question: string
  answer: string
}

interface ChatbotWhatsappClientProps {
  faqs: ChatbotFaqItem[]
}

const WHATSAPP_CTA_URL =
  'https://wa.me/5511922908507?text=Oi%2C%20quero%20um%20or%C3%A7amento%20gr%C3%A1tis%20para%20Chatbot%20com%20IA%20no%20WhatsApp'

const METRICS = [
  {
    value: '< 5s',
    label: 'Tempo de resposta no WhatsApp',
  },
  {
    value: '24/7',
    label: 'Inclusive madrugada e fins de semana',
  },
  {
    value: '100%',
    label: 'Treinado nas regras do seu negócio',
  },
]

const CAPABILITIES = [
  {
    icon: MessageSquare,
    title: 'Atendimento humanizado com IA',
    desc: 'Entende áudios e mensagens de texto em linguagem natural e responde como um especialista da sua equipe — sem menus engessados.',
  },
  {
    icon: UserCheck,
    title: 'Qualificação automática de leads',
    desc: 'Faz as perguntas certas para identificar necessidade, urgência, orçamento ou convênio antes de passar o contato para o time.',
  },
  {
    icon: CalendarCheck,
    title: 'Agendamento direto no Google Agenda/CRM',
    desc: 'Consulta horários livres em tempo real, marca consultas ou reuniões e registra todos os dados automaticamente no seu CRM.',
  },
  {
    icon: GitBranch,
    title: 'Transferência suave para humano quando necessário',
    desc: 'Quando o cliente pede atendimento humano ou surge um caso complexo, o bot transfere a conversa com um resumo completo já pronto.',
  },
  {
    icon: RefreshCw,
    title: 'Follow-up inteligente para quem parou de responder',
    desc: 'Retoma contatos que esfriaram no meio da conversa com mensagens contextuais para recuperar vendas que iriam para o concorrente.',
  },
  {
    icon: Zap,
    title: 'Integração com seu site e anúncios',
    desc: 'Recebe leads vindos do Google Ads, Meta Ads, Instagram e formulários do site, iniciando o atendimento imediato no WhatsApp.',
  },
]

const COMPARISON_ROWS = [
  {
    criteria: 'Tempo de resposta',
    manual: 'Minutos ou horas esperando alguém ficar livre.',
    ai: 'Menos de 5 segundos, mantendo o cliente quente na conversa.',
  },
  {
    criteria: 'Horário de atendimento',
    manual: 'Limitado ao horário comercial e dias úteis.',
    ai: '24 horas por dia, 7 dias por semana — inclusive feriados.',
  },
  {
    criteria: 'Perda de leads',
    manual: 'Clientes mandam mensagem à noite e fecham com quem responde primeiro.',
    ai: 'Atendimento imediato, qualificação e agendamento na hora.',
  },
  {
    criteria: 'Custo operacional',
    manual: 'Equipe sobrecarregada respondendo dúvidas repetitivas o dia todo.',
    ai: 'Atendimentos simultâneos ilimitados com foco humano só no fechamento.',
  },
  {
    criteria: 'Organização',
    manual: 'Conversas soltas no celular sem histórico estruturado.',
    ai: 'Resumo do lead, tags e registro automático no CRM ou agenda.',
  },
]

const IMPLEMENTATION_STEPS = [
  {
    num: '01',
    title: 'Diagnóstico e treinamento',
    desc: 'Mapeamos seus serviços, dúvidas frequentes, tom de voz e regras comerciais para treinar a IA exatamente com a realidade da sua empresa.',
  },
  {
    num: '02',
    title: 'Configuração e testes no WhatsApp',
    desc: 'Conectamos ao seu WhatsApp, agenda ou CRM e validamos cada fluxo de conversa com você acompanhando tudo na prática.',
  },
  {
    num: '03',
    title: 'Ativação e acompanhamento contínuo',
    desc: 'Colocamos o chatbot no ar atendendo seus clientes reais e ajustamos respostas continuamente para aumentar agendamentos e vendas.',
  },
]

const BUSINESS_NICHES = [
  {
    icon: Stethoscope,
    title: 'Clínicas e Consultórios',
    desc: 'Confirma convênios, tira dúvidas sobre procedimentos e preenche horários vagos direto na agenda médica ou odontológica.',
    highlight: 'Menos faltas e agenda cheia',
  },
  {
    icon: Scale,
    title: 'Escritórios de Advocacia e Contabilidade',
    desc: 'Faz a triagem inicial do caso, coleta documentos básicos e agenda reuniões apenas com clientes dentro do perfil do escritório.',
    highlight: 'Triagem jurídica e fiscal 24h',
  },
  {
    icon: Wrench,
    title: 'Prestadores de Serviço Local',
    desc: 'Orça atendimentos por bairro ou cidade, coleta fotos ou medidas do problema e garante resposta antes dos concorrentes.',
    highlight: 'Resposta rápida no Google Maps e Ads',
  },
  {
    icon: Building2,
    title: 'Empresas B2B e Distribuidoras',
    desc: 'Qualifica CNPJ, volume de pedido, prazo de entrega e encaminha cotações estruturadas direto para o vendedor responsável.',
    highlight: 'Propostas mais rápidas para o comercial',
  },
]

export function ChatbotWhatsappClient({ faqs }: ChatbotWhatsappClientProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <article className={styles.page}>
      {/* 1. Hero */}
      <section className={styles.hero} aria-labelledby="chatbot-hero-title">
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className={styles.badge}>
                <Bot size={14} aria-hidden="true" />
                Automação &amp; IA no WhatsApp
              </span>

              <h1 id="chatbot-hero-title" className={styles.heroTitle}>
                SEU WHATSAPP RESPONDENDO E VENDENDO{' '}
                <span className={styles.heroTitleAccent}>24 HORAS.</span>
              </h1>

              <p className={styles.heroSubtitle}>
                Chega de perder vendas por demora no atendimento ou espantar clientes com
                menus robóticos de &ldquo;digite 1 ou 2&rdquo;. Criamos um chatbot com IA
                treinado no seu negócio para conversar de forma natural, qualificar leads e
                agendar horários automaticamente.
              </p>

              <div className={styles.metricsGrid} aria-label="Indicadores do chatbot">
                {METRICS.map((metric) => (
                  <div key={metric.value} className={styles.metricItem}>
                    <span className={styles.metricValue}>{metric.value}</span>
                    <span className={styles.metricLabel}>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.ctaGroup}>
                <a
                  href={WHATSAPP_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  Pedir Orçamento Grátis no WhatsApp
                  <ArrowRight size={16} aria-hidden="true" />
                </a>

                <Link href="/simulador" className={styles.secondaryBtn}>
                  Simular Meu Projeto
                </Link>
              </div>
            </div>

            <div className={styles.heroDemo}>
              <WhatsAppBotDemo />
            </div>
          </div>
        </div>
      </section>

      {/* 2. O Que o Chatbot Faz na Prática */}
      <section className={styles.sectionSurface} aria-labelledby="capabilities-title">
        <div className="container">
          <header className={styles.sectionHeader}>
            <span className="section-label">O Que o Chatbot Faz na Prática</span>
            <h2 id="capabilities-title" className={styles.sectionTitle}>
              Atendimento inteligente que resolve, qualifica e vende
            </h2>
            <p className={styles.sectionLead}>
              Não é um fluxo engessado de palavras-chave. A IA entende o contexto real da
              conversa e executa ações conectadas à operação da sua empresa.
            </p>
          </header>

          <div className={styles.featuresGrid}>
            {CAPABILITIES.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className={styles.featureCard}>
                  <div className={styles.featureIconWrap} aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className={styles.featureTitle}>{item.title}</h3>
                  <p className={styles.featureDesc}>{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Comparativo: Atendimento Manual vs. Chatbot com IA */}
      <section className={styles.section} aria-labelledby="comparison-title">
        <div className="container">
          <header className={styles.sectionHeader}>
            <span className="section-label">Comparativo Operacional</span>
            <h2 id="comparison-title" className={styles.sectionTitle}>
              Atendimento Manual vs. Chatbot com IA Autobotia
            </h2>
            <p className={styles.sectionLead}>
              Veja o impacto direto na velocidade de resposta, retenção de leads e rotina
              da sua equipe comercial.
            </p>
          </header>

          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th scope="col" className={styles.compareHeadCell}>
                  Critério
                </th>
                <th scope="col" className={styles.compareHeadCell}>
                  Atendimento Manual
                </th>
                <th
                  scope="col"
                  className={`${styles.compareHeadCell} ${styles.compareHeadCellHighlight}`}
                >
                  Chatbot com IA Autobotia
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criteria}>
                  <th scope="row" className={styles.compareCriteria}>
                    {row.criteria}
                  </th>
                  <td
                    className={`${styles.compareCell} ${styles.compareManual}`}
                    data-label="Atendimento Manual"
                  >
                    <div className={styles.compareCellInner}>
                      <X size={16} className={styles.iconNegative} aria-hidden="true" />
                      <span>{row.manual}</span>
                    </div>
                  </td>
                  <td
                    className={`${styles.compareCell} ${styles.compareAi}`}
                    data-label="Chatbot com IA Autobotia"
                  >
                    <div className={styles.compareCellInner}>
                      <Check size={16} className={styles.iconPositive} aria-hidden="true" />
                      <span>{row.ai}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Como Implementamos em 3 Passos */}
      <section className={styles.sectionSurface} aria-labelledby="steps-title">
        <div className="container">
          <header className={styles.sectionHeader}>
            <span className="section-label">Processo Sem Complicação</span>
            <h2 id="steps-title" className={styles.sectionTitle}>
              Como implementamos em 3 passos
            </h2>
            <p className={styles.sectionLead}>
              Você não precisa entender de prompts, APIs ou integrações. Cuidamos de toda a
              engenharia e entregamos seu WhatsApp pronto para converter.
            </p>
          </header>

          <div className={styles.stepsGrid}>
            {IMPLEMENTATION_STEPS.map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <span className={styles.stepNum}>{step.num}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Para Quais Negócios Funciona Melhor */}
      <section className={styles.section} aria-labelledby="niches-title">
        <div className="container">
          <header className={styles.sectionHeader}>
            <span className="section-label">Segmentos Atendidos</span>
            <h2 id="niches-title" className={styles.sectionTitle}>
              Para quais negócios funciona melhor
            </h2>
            <p className={styles.sectionLead}>
              Adaptamos o treinamento da IA para o vocabulário, regras e jornada de compra
              de cada setor.
            </p>
          </header>

          <div className={styles.nichesGrid}>
            {BUSINESS_NICHES.map((niche) => {
              const Icon = niche.icon
              return (
                <div key={niche.title} className={styles.nicheCard}>
                  <div className={styles.nicheHeader}>
                    <Icon size={20} aria-hidden="true" />
                    <h3 className={styles.nicheTitle}>{niche.title}</h3>
                  </div>
                  <p className={styles.nicheDesc}>{niche.desc}</p>
                  <p className={styles.nicheHighlight}>{niche.highlight}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Perguntas Frequentes (FAQ) */}
      <section className={styles.sectionSurface} aria-labelledby="faq-title">
        <div className="container">
          <header className={styles.sectionHeaderCenter}>
            <span className="section-label">Dúvidas Frequentes</span>
            <h2 id="faq-title" className={styles.sectionTitle}>
              Perguntas sobre o Chatbot com IA
            </h2>
            <p className={styles.sectionLead}>
              Tudo o que você precisa saber antes de automatizar o atendimento da sua
              empresa no WhatsApp.
            </p>
          </header>

          <div className={styles.faqContainer}>
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                title={faq.question}
                isOpen={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                {faq.answer}
              </AccordionItem>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Final */}
      <section className={styles.finalCtaSection} aria-labelledby="final-cta-title">
        <div className="container">
          <div className={styles.finalCtaBox}>
            <span className={styles.finalCtaLabel}>Orçamento Grátis e Personalizado</span>
            <h2 id="final-cta-title" className={styles.finalCtaTitle}>
              QUER VER UM CHATBOT TESTADO PRO SEU NEGÓCIO?
            </h2>
            <p className={styles.finalCtaDesc}>
              Peça um orçamento grátis no WhatsApp agora. Analisamos o seu atendimento
              atual, montamos uma demonstração personalizada para o seu segmento e enviamos
              a proposta sob medida — sem compromisso.
            </p>
            <a
              href={WHATSAPP_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.finalCtaBtn}
            >
              Pedir Orçamento Grátis no WhatsApp
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p className={styles.finalCtaNote}>
              Atendimento consultivo direto no WhatsApp · Sem tabela engessada · 100% sob
              medida
            </p>
          </div>
        </div>
      </section>
    </article>
  )
}
