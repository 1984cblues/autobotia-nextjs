import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import React from "react";
import Link from "next/link";
import {
  MediaViewer,
  ImageViewer,
  VideoViewer,
} from "@/components/blog/media-viewer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui-blog/accordion";
import { AuthorCard } from "@/components/blog/author-card";
import { getAuthor, type AuthorKey } from "@/lib/authors";
import { CopyHeader } from "@/components/blog/copy-header";

const createHeading = (level: number) => {
  const Heading = ({
    children,
    ...props
  }: React.HTMLAttributes<HTMLHeadingElement>) => {
    return <CopyHeader level={level} {...props}>{children}</CopyHeader>;
  };

  Heading.displayName = `Heading${level}`;
  return Heading;
};

interface AuthorProps {
  id: AuthorKey;
}

function Author({ id }: AuthorProps) {
  const author = getAuthor(id);
  return <AuthorCard author={author} className="my-8" />;
}

function MdxAnchor({
  href = "",
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = /^https?:\/\//i.test(href);
  if (isExternal) {
    const isPartner = href.includes("bottly.com.br");
    return (
      <a
        href={href}
        target="_blank"
        rel={isPartner ? "noopener noreferrer sponsored" : "noopener noreferrer"}
        className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900"
      {...props}
    >
      {children}
    </Link>
  );
}

function MdxImage({
  src,
  alt = "",
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="my-6 w-full rounded-lg border border-border shadow-sm"
      {...props}
    />
  );
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    MediaViewer,
    ImageViewer,
    VideoViewer,
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
    Author,
    a: MdxAnchor,
    img: MdxImage,
    h1: createHeading(1),
    h2: createHeading(2),
    h3: createHeading(3),
    h4: createHeading(4),
    h5: createHeading(5),
    h6: createHeading(6),
    ...components,
  };
}

export const useMDXComponents = getMDXComponents;
