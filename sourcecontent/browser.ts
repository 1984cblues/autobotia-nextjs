// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"atendente-24h-vs-chatbot-whatsapp-custo.mdx": () => import("../blog/content/atendente-24h-vs-chatbot-whatsapp-custo.mdx?collection=docs"), "chatbot-ia-whatsapp-para-empresas.mdx": () => import("../blog/content/chatbot-ia-whatsapp-para-empresas.mdx?collection=docs"), "como-aparecer-no-chatgpt-e-google-geo.mdx": () => import("../blog/content/como-aparecer-no-chatgpt-e-google-geo.mdx?collection=docs"), "como-colocar-inteligencia-artificial-chatgpt-no-whatsapp.mdx": () => import("../blog/content/como-colocar-inteligencia-artificial-chatgpt-no-whatsapp.mdx?collection=docs"), "como-colocar-varios-atendentes-mesmo-numero-whatsapp.mdx": () => import("../blog/content/como-colocar-varios-atendentes-mesmo-numero-whatsapp.mdx?collection=docs"), "como-organizar-whatsapp-profissional-autonomo-pequena-equipe.mdx": () => import("../blog/content/como-organizar-whatsapp-profissional-autonomo-pequena-equipe.mdx?collection=docs"), "crm-para-whatsapp-com-kanban-funil-de-vendas.mdx": () => import("../blog/content/crm-para-whatsapp-com-kanban-funil-de-vendas.mdx?collection=docs"), "quanto-custa-api-oficial-whatsapp-janela-24h.mdx": () => import("../blog/content/quanto-custa-api-oficial-whatsapp-janela-24h.mdx?collection=docs"), "quanto-custa-site-profissional-2026.mdx": () => import("../blog/content/quanto-custa-site-profissional-2026.mdx?collection=docs"), "seo-local-google-maps-mais-clientes.mdx": () => import("../blog/content/seo-local-google-maps-mais-clientes.mdx?collection=docs"), "whatsapp-banido-robo-api-oficial-meta-vs-qr-code.mdx": () => import("../blog/content/whatsapp-banido-robo-api-oficial-meta-vs-qr-code.mdx?collection=docs"), "wordpress-vs-nextjs-velocidade-seo.mdx": () => import("../blog/content/wordpress-vs-nextjs-velocidade-seo.mdx?collection=docs"), }),
};
export default browserCollections;