/// <reference types="vite/client" />

const baseUrl = import.meta.env.BASE_URL;

interface BookCoverSource {
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceUrl: string;
}

export const bookCovers: Record<string, BookCoverSource> = {
  oil: {
    src: `${baseUrl}images/books/oil-first-edition.jpg`,
    alt: 'Обложка первого издания романа Oil!, 1927 год',
    width: 500,
    height: 795,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Oil!_(Upton_Sinclair_novel_-_cover_art).jpg',
  },
  'the-great-gatsby': {
    src: `${baseUrl}images/books/great-gatsby-first-edition.jpg`,
    alt: 'Восстановленная обложка первого издания The Great Gatsby, 1925 год',
    width: 500,
    height: 709,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Great_Gatsby_Cover_1925_Retouched.jpg',
  },
  'the-grapes-of-wrath': {
    src: `${baseUrl}images/books/grapes-of-wrath-first-edition.jpg`,
    alt: 'Обложка первого издания The Grapes of Wrath, 1939 год',
    width: 500,
    height: 741,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Grapes_of_Wrath_(1939_1st_ed_cover).jpg',
  },
};

// Wikimedia Commons marks these files as public domain in the United States only.
export const coverRightsNotice =
  'Wikimedia Commons отмечает эти файлы как общественное достояние в США. Это не подтверждает их правовой статус в других странах.';
