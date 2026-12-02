import { describe, expect, it } from "vitest";
import type { Book } from "../types";
import { addBook, removeBook } from "./cart";

const firstBook: Book = {
  id: "book-1",
  title: "First Book",
  author: "A. Author",
  priceCents: 1200,
};

const secondBook: Book = {
  id: "book-2",
  title: "Second Book",
  author: "B. Author",
  priceCents: 1800,
};

describe("addBook", () => {
  it("adds a book to an empty list without mutating it", () => {
    const items: Book[] = [];

    const result = addBook(items, firstBook);

    expect(result).toEqual([firstBook]);
    expect(result).not.toBe(items);
    expect(items).toEqual([]);
  });

  it("adds a book to existing items without mutating them", () => {
    const items = [firstBook];

    const result = addBook(items, secondBook);

    expect(result).toEqual([firstBook, secondBook]);
    expect(result).not.toBe(items);
    expect(items).toEqual([firstBook]);
  });

  it("does not add the same book ID twice", () => {
    const items = [firstBook];
    const duplicateWithSameId = { ...firstBook, title: "A different title" };

    const result = addBook(items, duplicateWithSameId);

    expect(result).toEqual([firstBook]);
    expect(result).not.toBe(items);
    expect(items).toEqual([firstBook]);
  });
});

describe("removeBook", () => {
  it("removes the book with the matching ID without mutating the list", () => {
    const items = [firstBook, secondBook];

    const result = removeBook(items, firstBook.id);

    expect(result).toEqual([secondBook]);
    expect(result).not.toBe(items);
    expect(items).toEqual([firstBook, secondBook]);
  });

  it("returns an unchanged list when the ID is not present", () => {
    const items = [firstBook];

    const result = removeBook(items, "missing-book");

    expect(result).toEqual([firstBook]);
    expect(result).not.toBe(items);
    expect(items).toEqual([firstBook]);
  });
});
