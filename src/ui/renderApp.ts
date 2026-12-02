import { bookCovers } from '../data/bookCovers';
import { books } from '../data/books';

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function renderApp(root: HTMLElement): void {
  root.innerHTML = `
    <header class="site-header">
      <h1 class="site-title">Книжный магазин</h1>
      <nav class="site-nav" aria-label="Разделы сайта">
        <button class="nav-button" type="button" data-page="about" aria-controls="about" aria-current="page">О нас</button>
        <button class="nav-button" type="button" data-page="catalog" aria-controls="catalog">Каталог</button>
      </nav>
    </header>
    <section class="page-section" id="about" aria-labelledby="about-heading">
      <h2 class="section-title" id="about-heading">О нас</h2>
      <p class="about-copy">Небольшой учебный книжный магазин с подборкой американской классики. Здесь можно посмотреть книги. Проект создан в рамках обучения в RS School.</p>
      <div class="about-contributor">
        <h3>Вклад в проект</h3>
        <p><strong>SGudman</strong> — автор проекта: выбрал тему и согласовал содержание и требования.</p>
      </div>
    </section>
    <section class="page-section" id="catalog" aria-labelledby="catalog-heading" hidden>
      <h2 class="section-title" id="catalog-heading">Каталог</h2>
      <ul class="shelf-list" aria-label="Книги на полке" tabindex="0">
        ${books
          .map(
            (book) => {
              const cover = bookCovers[book.id];

              return `
                <li class="shelf-book">
                  <figure class="book-cover">
                    <img src="${cover.src}" alt="${cover.alt}" width="${cover.width}" height="${cover.height}" loading="lazy" decoding="async" />
                  </figure>
                  <h3>${book.title}</h3>
                  <p>${book.author}</p>
                  <p class="shelf-price">${priceFormatter.format(book.priceCents / 100)}</p>
                </li>
              `;
            },
          )
          .join('')}
      </ul>
    </section>
  `;

  const sections = root.querySelectorAll<HTMLElement>('section');
  const pageButtons = root.querySelectorAll<HTMLButtonElement>('[data-page]');

  pageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const page = button.dataset.page;

      sections.forEach((section) => {
        section.hidden = section.id !== page;
      });

      pageButtons.forEach((pageButton) => {
        if (pageButton === button) {
          pageButton.setAttribute('aria-current', 'page');
        } else {
          pageButton.removeAttribute('aria-current');
        }
      });
    });
  });
}
