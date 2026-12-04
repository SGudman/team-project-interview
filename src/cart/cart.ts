import type { Book } from "../types";

export function addBook(items: Book[], book: Book): Book[] {
  if (items.some((item) => item.id === book.id)) {
    return [...items];
  }

  return [...items, book];
}

export function removeBook(items: Book[], id: string): Book[] {
  return items.filter((item) => item.id !== id);
}
