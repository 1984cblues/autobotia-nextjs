export interface Author {
  name: string;
  position: string;
  avatar: string;
}

export const authors: Record<string, Author> = {
  felipe: {
    name: "Felipe",
    position: "Especialista em SEO, IA e Automação | Autobotia",
    avatar: "/authors/autobotia.svg",
  },
  autobotia: {
    name: "Equipe Autobotia",
    position: "Estratégia Digital, SEO & GEO",
    avatar: "/authors/autobotia.svg",
  },
} as const;

export type AuthorKey = keyof typeof authors;

export function getAuthor(key: AuthorKey): Author {
  return authors[key];
}

export function isValidAuthor(key: string): key is AuthorKey {
  return key in authors;
}
