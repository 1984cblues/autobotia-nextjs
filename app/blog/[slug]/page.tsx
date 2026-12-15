import type { Metadata } from "next";
import { docs, meta } from "@/sourcecontent/server";
import { DocsBody } from "fumadocs-ui/page";
import { loader } from "fumadocs-core/source";
import { toFumadocsSource } from "fumadocs-mdx/runtime/server";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui-blog/button";
import Link from "next/link";
import Image from "next/image";

import { TableOfContents } from "@/components/blog/table-of-contents";
import { MobileTableOfContents } from "@/components/blog/mobile-toc";
import { AuthorCard } from "@/components/blog/author-card";
import { ReadMoreSection } from "@/components/blog/read-more-section";
import { PromoContent } from "@/components/blog/promo-content";
import { getAuthor, isValidAuthor } from "@/lib/authors";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { HashScrollHandler } from "@/components/blog/hash-scroll-handler";

interface PageProps {
  params: Promise<{ slug: string }>;
}

interface BlogPostData {
  title: string;
  seoTitle?: string;
  description?: string;
  date: string;
  tags?: string[];
  featured?: boolean;
  readTime?: string;
  author?: string;
  authorImage?: string;
  thumbnail?: string;
  faqs?: Array<{ q: string; a: string }>;
  body: React.ComponentType;
}

const blogSource = loader({
  baseUrl: "/blog",
  source: toFumadocsSource(docs as any, meta as any),
});

const formatDate = (date: Date): string => {
  return date.toLocaleDateString("pt-BR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export async function generateStaticParams() {
  const pages = blogSource.getPages() as Array<{ slugs?: string[]; url: string }>;
  return pages
    .map((p) => {
      const slug = p.slugs?.[0] ?? p.url.replace(/^\/blog\//, "");
      return slug ? { slug } : null;
    })
    .filter((item): item is { slug: string } => item !== null);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = (blogSource.getPage([slug]) as unknown) as { data: BlogPostData } | null;

  if (!page) {
    return {
      title: "Artigo não encontrado",
    };
  }

  const canonicalUrl = `https://www.autobotia.com.br/blog/${slug}`;
  const ogImage = page.data.thumbnail || "/og-image.png";
  const metaTitle = page.data.seoTitle || page.data.title;

  return {
    title: metaTitle,
    description:
      page.data.description ||
      "Artigo da Autobotia sobre SEO, criação de sites, IA (GEO) e Chatbot para WhatsApp.",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: metaTitle,
      description: page.data.description,
      publishedTime: page.data.date,
      tags: page.data.tags,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.data.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: page.data.description,
      images: [ogImage],
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    notFound();
  }

  const page = (blogSource.getPage([slug]) as unknown) as { data: BlogPostData } | null;

  if (!page) {
    notFound();
  }

  const MDX = page.data.body;
  const date = new Date(page.data.date);
  const formattedDate = formatDate(date);
  const canonicalUrl = `https://www.autobotia.com.br/blog/${slug}`;
  const authorObj =
    page.data.author && isValidAuthor(page.data.author)
      ? getAuthor(page.data.author)
      : null;

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      headline: page.data.title,
      description: page.data.description,
      datePublished: page.data.date,
      dateModified: page.data.date,
      inLanguage: "pt-BR",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      image: page.data.thumbnail
        ? `https://www.autobotia.com.br${page.data.thumbnail}`
        : "https://www.autobotia.com.br/og-image.png",
      author: {
        "@type": "Organization",
        "@id": "https://www.autobotia.com.br/#organization",
        name: authorObj?.name || "Autobotia",
      },
      publisher: {
        "@id": "https://www.autobotia.com.br/#organization",
      },
      keywords: page.data.tags?.join(", "),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.autobotia.com.br" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.autobotia.com.br/blog" },
        { "@type": "ListItem", position: 3, name: page.data.title, item: canonicalUrl },
      ],
    },
  ];

  if (page.data.faqs && page.data.faqs.length > 0) {
    jsonLdGraph.push({
      "@type": "FAQPage",
      mainEntity: page.data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": jsonLdGraph,
  };

  return (
    <div className="min-h-screen bg-background relative pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HashScrollHandler />
      <div className="absolute top-0 left-0 z-0 w-full h-[200px] [mask-image:linear-gradient(to_top,transparent_25%,black_95%)]">
        <FlickeringGrid
          className="absolute top-0 left-0 size-full"
          squareSize={4}
          gridGap={6}
          color="#1E40AF"
          maxOpacity={0.15}
          flickerChance={0.05}
        />
      </div>

      <div className="space-y-4 border-b border-border relative z-10 pt-20">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 p-6">
          <div className="flex flex-wrap items-center gap-3 gap-y-5 text-sm text-muted-foreground">
            <Button variant="outline" asChild className="h-8 px-3">
              <Link href="/blog" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar para o blog</span>
              </Link>
            </Button>
            {page.data.tags && page.data.tags.length > 0 && (
              <div className="flex flex-wrap gap-3 text-muted-foreground">
                {page.data.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="h-6 w-fit px-3 text-sm font-medium bg-muted text-muted-foreground rounded-md border flex items-center justify-center"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <time dateTime={page.data.date} className="font-medium text-muted-foreground">
              {formattedDate}
            </time>
            {page.data.readTime && (
              <span className="font-medium text-muted-foreground">
                · {page.data.readTime}
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tighter text-balance text-foreground">
            {page.data.title}
          </h1>

          {page.data.description && (
            <p className="text-muted-foreground max-w-4xl md:text-lg md:text-balance">
              {page.data.description}
            </p>
          )}
        </div>
      </div>
      <div className="flex divide-x divide-border relative max-w-7xl mx-auto px-4 md:px-0 z-10">
        <div className="absolute max-w-7xl mx-auto left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] lg:w-full h-full border-x border-border p-0 pointer-events-none" />
        <article className="w-full p-0 overflow-hidden">
          {page.data.thumbnail && (
            <div className="relative w-full h-[380px] md:h-[460px] overflow-hidden object-cover border-b border-border bg-white">
              <Image
                src={page.data.thumbnail}
                alt={page.data.title}
                fill
                className="object-contain p-4"
                priority
              />
            </div>
          )}
          <div className="p-6 lg:p-10">
            <div className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-headings:font-semibold prose-a:underline prose-headings:tracking-tight prose-headings:text-balance prose-p:tracking-tight prose-lg text-foreground">
              <DocsBody>
                <MDX />
              </DocsBody>
            </div>
          </div>
          <div className="mt-10 mb-20">
            <ReadMoreSection
              currentSlug={[slug]}
              currentTags={page.data.tags}
            />
          </div>
        </article>

        <aside className="hidden lg:block w-[350px] flex-shrink-0 p-6 lg:p-10 bg-muted/20">
          <div className="sticky top-24 space-y-8">
            {authorObj && <AuthorCard author={authorObj} />}
            <div className="border border-border rounded-lg p-6 bg-card box-shadow-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Sumário</p>
              <TableOfContents />
            </div>
            <PromoContent variant="desktop" />
          </div>
        </aside>
      </div>

      <MobileTableOfContents />
    </div>
  );
}
