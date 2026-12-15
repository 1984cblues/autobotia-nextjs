// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"chatbot-ia-whatsapp-para-empresas.mdx": () => import("../blog/content/chatbot-ia-whatsapp-para-empresas.mdx?collection=docs"), "como-aparecer-no-chatgpt-e-google-geo.mdx": () => import("../blog/content/como-aparecer-no-chatgpt-e-google-geo.mdx?collection=docs"), "quanto-custa-site-profissional-2026.mdx": () => import("../blog/content/quanto-custa-site-profissional-2026.mdx?collection=docs"), "seo-local-google-maps-mais-clientes.mdx": () => import("../blog/content/seo-local-google-maps-mais-clientes.mdx?collection=docs"), "wordpress-vs-nextjs-velocidade-seo.mdx": () => import("../blog/content/wordpress-vs-nextjs-velocidade-seo.mdx?collection=docs"), }),
};
export default browserCollections;