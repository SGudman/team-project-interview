export interface Book {
  id: string;
  title: string;
  author: string;
  /** Price in integer minor currency units, such as cents. */
  priceCents: number;
}
