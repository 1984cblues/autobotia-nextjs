'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCheck, RotateCcw, ShieldCheck } from 'lucide-react'
import styles from './WhatsAppBotDemo.module.css'

type SegmentId = 'clinica' | 'advocacia' | 'b2b'

interface ChatMessage {
  id: string
  sender: 'client' | 'bot'
  text: string
  time: string
}

interface SegmentScenario {
  id: SegmentId
  label: string
  businessName: string
  initials: string
  dateLabel: string
  messages: ChatMessage[]
}

const SCENARIOS: SegmentScenario[] = [
  {
    id: 'clinica',
    label: 'Clínica / Saúde',
    businessName: 'Clínica Vida & Saúde',
    initials: 'CV',
    dateLabel: 'Hoje · Fora do horário comercial',
    messages: [
      {
        id: 'c1',
        sender: 'client',
        text: 'Oi, boa noite! Vocês têm horário pra consulta dermatológica amanhã à tarde? Aceitam convênio?',
        time: '22:14',
      },
      {
        id: 'c2',
        sender: 'bot',
        text: 'Boa noite! Tudo bem? 😊 Aqui é da Clínica Vida & Saúde.\n\nSim, atendemos convênios (Bradesco, SulAmérica e Unimed) e particular. Amanhã temos horário às 15h30 e às 17h00 com a Dra. Camila. Qual fica melhor pra você?',
        time: '22:14',
      },
      {
        id: 'c3',
        sender: 'client',
        text: '15h30 é perfeito! Meu nome é Mariana Costa, convênio SulAmérica.',
        time: '22:15',
      },
      {
        id: 'c4',
        sender: 'bot',
        text: 'Perfeito, Mariana! Pré-agendei sua consulta para amanhã às 15h30 pelo convênio SulAmérica e já enviei a confirmação na agenda da clínica.\n\nChegue 10 min antes com documento e carteirinha. Precisa do endereço com link do Maps?',
        time: '22:15',
      },
    ],
  },
  {
    id: 'advocacia',
    label: 'Advocacia / Serviços',
    businessName: 'Monteiro & Associados',
    initials: 'MA',
    dateLabel: 'Hoje · Atendimento noturno',
    messages: [
      {
        id: 'a1',
        sender: 'client',
        text: 'Boa noite, fui demitido hoje sem justa causa e acho que não calcularam minhas horas extras direito. Vocês atendem trabalhista?',
        time: '21:47',
      },
      {
        id: 'a2',
        sender: 'bot',
        text: 'Boa noite! Sinto muito por esse momento — atuamos sim com Direito Trabalhista.\n\nPara o Dr. Rafael já analisar seu caso amanhã cedo com prioridade: você trabalhou quanto tempo na empresa e tem o termo de rescisão ou holerites?',
        time: '21:47',
      },
      {
        id: 'a3',
        sender: 'client',
        text: 'Trabalhei 3 anos e 4 meses. Tenho os últimos holerites e o extrato do ponto no celular.',
        time: '21:48',
      },
      {
        id: 'a4',
        sender: 'bot',
        text: 'Ótimo, esses documentos já ajudam muito! Separei um horário de avaliação amanhã às 09h30 por vídeo ou WhatsApp.\n\nPosso confirmar às 09h30 e enviar o resumo do seu caso direto pro Dr. Rafael?',
        time: '21:48',
      },
      {
        id: 'a5',
        sender: 'client',
        text: 'Pode confirmar sim! Obrigado pela agilidade a essa hora.',
        time: '21:49',
      },
    ],
  },
  {
    id: 'b2b',
    label: 'Empresa B2B',
    businessName: 'Apex Distribuidora B2B',
    initials: 'AX',
    dateLabel: 'Hoje · Domingo à noite',
    messages: [
      {
        id: 'b1',
        sender: 'client',
        text: 'Olá, preciso de cotação para 180 caixas de embalagem térmica com entrega em Campinas ainda esta semana.',
        time: '20:32',
      },
      {
        id: 'b2',
        sender: 'bot',
        text: 'Olá! Temos estoque imediato para 180 caixas com entrega expressa em Campinas em até 48h úteis.\n\nPara gerar sua proposta comercial agora: a compra é para CNPJ e qual medida vocês utilizam (15L, 30L ou 50L)?',
        time: '20:32',
      },
      {
        id: 'b3',
        sender: 'client',
        text: 'Sim, CNPJ! Medida de 30L, faturamento 28 dias se possível.',
        time: '20:33',
      },
      {
        id: 'b4',
        sender: 'bot',
        text: 'Anotado! Volume de 180 un. (30L), entrega Campinas e condição 28 dias no CNPJ.\n\nJá gerei o protocolo #B2B-409 para nosso consultor comercial enviar a proposta formal logo às 08h00 — com prioridade no faturamento.',
        time: '20:33',
      },
    ],
  },
]

export function WhatsAppBotDemo() {
  const [activeSegment, setActiveSegment] = useState<SegmentId>('clinica')
  const [visibleCount, setVisibleCount] = useState<number>(1)
  const [isTyping, setIsTyping] = useState<boolean>(false)
  const [replayNonce, setReplayNonce] = useState<number>(0)
  const chatBodyRef = useRef<HTMLDivElement>(null)

  const currentScenario =
    SCENARIOS.find((item) => item.id === activeSegment) ?? SCENARIOS[0]

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = []
    const messages = currentScenario.messages

    setVisibleCount(1)
    setIsTyping(false)

    let elapsed = 450

    for (let index = 1; index < messages.length; index++) {
      const msg = messages[index]
      if (msg.sender === 'bot') {
        const typingStart = elapsed
        timeouts.push(
          setTimeout(() => {
            setIsTyping(true)
          }, typingStart)
        )
        elapsed += 850
      } else {
        elapsed += 650
      }

      const showAt = elapsed
      const nextCount = index + 1
      timeouts.push(
        setTimeout(() => {
          setIsTyping(false)
          setVisibleCount(nextCount)
        }, showAt)
      )

      elapsed += 600
    }

    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [activeSegment, replayNonce, currentScenario.messages])

  useEffect(() => {
    const el = chatBodyRef.current
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }, [visibleCount, isTyping])

  const handleSegmentChange = (segmentId: SegmentId) => {
    setActiveSegment(segmentId)
  }

  const handleRestart = () => {
    setReplayNonce((prev) => prev + 1)
  }

  const displayedMessages = currentScenario.messages.slice(0, visibleCount)

  return (
    <div className={styles.wrapper} aria-label="Demonstração interativa de Chatbot com IA no WhatsApp">
      <div className={styles.tabs} role="tablist" aria-label="Escolha um segmento para simular">
        {SCENARIOS.map((scenario) => {
          const isActive = scenario.id === activeSegment
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`whatsapp-demo-panel-${scenario.id}`}
              id={`whatsapp-demo-tab-${scenario.id}`}
              className={`${styles.tabButton} ${isActive ? styles.tabButtonActive : ''}`}
              onClick={() => handleSegmentChange(scenario.id)}
            >
              {scenario.label}
            </button>
          )
        })}
      </div>

      <div
        className={styles.phoneFrame}
        role="tabpanel"
        id={`whatsapp-demo-panel-${currentScenario.id}`}
        aria-labelledby={`whatsapp-demo-tab-${currentScenario.id}`}
      >
        <div className={styles.waHeader}>
          <div className={styles.waProfile}>
            <div className={styles.waAvatar} aria-hidden="true">
              {currentScenario.initials}
            </div>
            <div className={styles.waIdentity}>
              <div className={styles.waTitleRow}>
                <span className={styles.waName}>{currentScenario.businessName}</span>
                <ShieldCheck size={14} aria-hidden="true" />
              </div>
              <div className={styles.waStatus}>
                <span className={styles.onlineDot} aria-hidden="true" />
                <span>{isTyping ? 'digitando...' : 'online · IA ativa'}</span>
              </div>
            </div>
          </div>
          <span className={styles.waBadge}>WhatsApp Business</span>
        </div>

        <div className={styles.chatBody} ref={chatBodyRef} aria-live="polite">
          <div className={styles.dateChip}>{currentScenario.dateLabel}</div>

          {displayedMessages.map((msg) => {
            const isBot = msg.sender === 'bot'
            return (
              <div
                key={msg.id}
                className={`${styles.messageRow} ${
                  isBot ? styles.messageRowBot : styles.messageRowClient
                }`}
              >
                <div
                  className={`${styles.bubble} ${
                    isBot ? styles.bubbleBot : styles.bubbleClient
                  }`}
                >
                  {isBot && (
                    <span className={styles.bubbleSender}>Atendimento IA · Autobotia</span>
                  )}
                  <p className={styles.bubbleText}>{msg.text}</p>
                  <div className={styles.bubbleMeta}>
                    <span>{msg.time}</span>
                    {isBot && (
                      <CheckCheck
                        size={14}
                        className={styles.checkIcon}
                        aria-label="Mensagem lida"
                      />
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          {isTyping && (
            <div className={`${styles.messageRow} ${styles.messageRowBot}`}>
              <div className={styles.typingBubble}>
                <span>IA digitando</span>
                <span className={styles.typingDots} aria-hidden="true">
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                </span>
              </div>
            </div>
          )}
        </div>

        <div className={styles.waComposer}>
          <span className={styles.composerHint}>
            Atendimento natural, sem &ldquo;digite 1 ou 2&rdquo;
          </span>
          <button
            type="button"
            className={styles.restartBtn}
            onClick={handleRestart}
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reiniciar demonstração
          </button>
        </div>
      </div>

      <p className={styles.microFooter}>
        Responde em 3 segundos · 24h por dia · Integrado ao seu WhatsApp
      </p>
    </div>
  )
}
