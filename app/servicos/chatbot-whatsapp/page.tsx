import type { Metadata } from 'next'
import {
  ChatbotWhatsappClient,
  type ChatbotFaqItem,
} from './ChatbotWhatsappClient'

const PAGE_URL = 'https://www.autobotia.com.br/servicos/chatbot-whatsapp'
const PAGE_DESCRIPTION =
  'Chatbot para WhatsApp com IA: atendimento automático 24h, agendamento e qualificação de leads sem menus robóticos. Peça seu orçamento grátis.'

export const metadata: Metadata = {
  title: 'Chatbot com IA para WhatsApp para Empresas',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: PAGE_URL,
    siteName: 'Autobotia',
    title: 'Chatbot com IA para WhatsApp para Empresas | Autobotia',
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: '/assets/servicos/chatbot-whatsapp-hero.png',
        width: 1200,
        height: 630,
        alt: 'Chatbot com IA para WhatsApp para Empresas — Autobotia',
      },
    ],
  },
}

const CHATBOT_FAQS: ChatbotFaqItem[] = [
  {
    question: "O cliente vai perceber que é um robô chato de 'digite 1 ou 2'?",
    answer:
      'Não. Nosso chatbot usa Inteligência Artificial conversacional treinada no tom de voz da sua empresa. Ele entende texto e áudio em linguagem natural, responde com empatia e conduz a conversa como um atendente humano, sem menus numéricos engessados.',
  },
  {
    question: 'Funciona no meu número atual de WhatsApp?',
    answer:
      'Sim. Configuramos a automação no número que sua empresa já utiliza no WhatsApp Business ou via API oficial do WhatsApp, preservando seus contatos e histórico sem precisar trocar de telefone.',
  },
  {
    question:
      'E se o cliente fizer uma pergunta difícil ou quiser falar com uma pessoa?',
    answer:
      'A IA identifica quando a solicitação foge das regras configuradas ou quando o cliente pede atendimento humano. Nesse momento, ela transfere a conversa suavemente para a sua equipe já com um resumo completo do que foi tratado.',
  },
  {
    question: 'O chatbot consegue agendar horários e enviar informações?',
    answer:
      'Sim. Integramos o chatbot ao Google Agenda, sistema de agendamento ou CRM para consultar disponibilidade em tempo real, marcar horários, enviar localização, PDFs de apresentação e registrar todos os dados do lead.',
  },
  {
    question: 'Quanto tempo leva para colocar no ar?',
    answer:
      'Em média de 5 a 10 dias úteis, dependendo das integrações necessárias. Fazemos o diagnóstico, treinamos a IA com as informações do seu negócio e realizamos testes com você acompanhando cada detalhe antes da ativação.',
  },
  {
    question: 'Como funciona o orçamento?',
    answer:
      'Cada projeto é dimensionado conforme o volume de atendimentos, regras de qualificação e integrações da sua empresa. Basta chamar no WhatsApp para receber um orçamento grátis e personalizado sem compromisso.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Chatbot com IA para WhatsApp para Empresas',
  serviceType: 'Automação de Atendimento e Chatbot com Inteligência Artificial no WhatsApp',
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  provider: {
    '@id': 'https://www.autobotia.com.br/#organization',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Brasil',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CHATBOT_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Início',
      item: 'https://www.autobotia.com.br',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Serviços',
      item: 'https://www.autobotia.com.br/#servicos',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Chatbot WhatsApp',
      item: PAGE_URL,
    },
  ],
}

export default function ChatbotWhatsappPage() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(serviceSchema).replace(/</g, '\\u003c')}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema).replace(/</g, '\\u003c')}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c')}
      </script>
      <ChatbotWhatsappClient faqs={CHATBOT_FAQS} />
    </>
  )
}
