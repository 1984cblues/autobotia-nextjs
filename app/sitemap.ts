import { MetadataRoute } from 'next'
import { topCities } from '@/lib/data/cities'
import { docs, meta } from '@/sourcecontent/server'
import { loader } from 'fumadocs-core/source'
import { toFumadocsSource } from 'fumadocs-mdx/runtime/server'

const blogSource = loader({
  baseUrl: '/blog',
  source: toFumadocsSource(docs as any, meta as any),
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.autobotia.com.br'
  const now = new Date()

  // Core indexable static pages (excludes /simulador which is noindex)
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/estudos-de-caso`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  // Service pillar pages
  const services = [
    'chatbot-whatsapp',
    'web-design',
    'seo-local',
    'seo',
    'geo',
    'aeo',
  ]
  const servicePages: MetadataRoute.Sitemap = services.map((slug) => ({
    url: `${baseUrl}/servicos/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }))

  // Programmatic SEO City pages
  const cityPages: MetadataRoute.Sitemap = topCities.map((city) => ({
    url: `${baseUrl}/c/${city.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  // Blog posts
  let blogPages: MetadataRoute.Sitemap = []
  try {
    const posts = blogSource.getPages() as Array<{ url: string; data?: { date?: string } }>
    blogPages = posts.map((post) => {
      const parsedDate = post.data?.date ? new Date(post.data.date) : now
      return {
        url: `${baseUrl}${post.url}`,
        lastModified: Number.isNaN(parsedDate.getTime()) ? now : parsedDate,
        changeFrequency: 'monthly',
        priority: 0.8,
      }
    })
  } catch (e) {
    console.error('Error generating blog sitemap:', e)
  }

  return [...staticPages, ...servicePages, ...cityPages, ...blogPages]
}
