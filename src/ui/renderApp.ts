import { addBook, removeBook } from '../cart/cart';
import { bookCovers } from '../data/bookCovers';
import { books } from '../data/books';
import { calculateTotal } from '../data/calculateTotal';
import type { Book } from '../types';

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function renderApp(root: HTMLElement): void {
  let cart: Book[] = [];

  root.innerHTML = `
    <header class="site-header">
      <h1 class="site-title">Книжный магазин</h1>
      <nav class="site-nav" aria-label="Разделы сайта">
        <button class="nav-button" type="button" data-page="about" aria-controls="about" aria-current="page">О нас</button>
        <button class="nav-button" type="button" data-page="catalog" aria-controls="catalog">Каталог</button>
        <button class="nav-button" type="button" data-page="cart" aria-controls="cart">Корзина</button>
      </nav>
    </header>
    <section class="page-section" id="about" aria-labelledby="about-heading">
      <h2 class="section-title" id="about-heading">О нас</h2>
      <p class="about-copy">Небольшой учебный книжный магазин с подборкой американской классики. Здесь можно посмотреть книги. Проект создан в рамках обучения в RS School.</p>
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
                  <button class="action-button icon-button" type="button" data-add-book="${book.id}" aria-label="Добавить «${book.title}» в корзину" aria-pressed="false">＋</button>
                </li>
              `;
            },
          )
          .join('')}
      </ul>
      <div class="shelf-controls" aria-label="Листание полки">
        <button class="action-button shelf-control" type="button" data-shelf-direction="-1" aria-label="Предыдущая книга" disabled>Назад</button>
        <button class="action-button shelf-control" type="button" data-shelf-direction="1" aria-label="Следующая книга">Вперёд</button>
      </div>
    </section>
    <section class="page-section" id="cart" aria-labelledby="cart-heading" hidden>
      <h2 class="section-title" id="cart-heading">Корзина</h2>
      <p class="cart-empty" id="cart-empty">Корзина пуста</p>
      <ul class="cart-list" id="cart-items" aria-label="Книги в корзине"></ul>
      <p class="cart-total">Итого: <strong id="cart-total">${priceFormatter.format(0)}</strong></p>
    </section>
    <footer class="site-footer">
      <p><a href="https://github.com/SGudman">SGudman</a> — автор проекта: выбрал тему и согласовал содержание и требования.</p>
      <p><a href="https://github.com/SGudman/team-project-interview">Репозиторий на GitHub</a></p>
    </footer>
  `;

  const sections = root.querySelectorAll<HTMLElement>('section');
  const pageButtons = root.querySelectorAll<HTMLButtonElement>('[data-page]');
  const cartItems = root.querySelector<HTMLUListElement>('#cart-items');
  const cartEmpty = root.querySelector<HTMLElement>('#cart-empty');
  const cartTotal = root.querySelector<HTMLElement>('#cart-total');
  const shelf = root.querySelector<HTMLUListElement>('.shelf-list');
  const shelfPrevious = root.querySelector<HTMLButtonElement>('[data-shelf-direction="-1"]');
  const shelfNext = root.querySelector<HTMLButtonElement>('[data-shelf-direction="1"]');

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

      if (page === 'catalog') {
        updateShelfControls();
      }
    });
  });

  function updateShelfControls(): void {
    if (!shelf || !shelfPrevious || !shelfNext) {
      return;
    }

    shelfPrevious.disabled = shelf.scrollLeft <= 1;
    shelfNext.disabled = shelf.scrollLeft >= shelf.scrollWidth - shelf.clientWidth - 1;
  }

  shelf?.addEventListener('scroll', updateShelfControls);
  window.addEventListener('resize', updateShelfControls);
  updateShelfControls();

  root.querySelectorAll<HTMLButtonElement>('[data-shelf-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!shelf) {
        return;
      }

      const firstBook = shelf.querySelector<HTMLElement>('.shelf-book');
      if (!firstBook) {
        return;
      }

      const gap = Number.parseFloat(getComputedStyle(shelf).columnGap) || 0;
      const direction = Number(button.dataset.shelfDirection);
      const maxScroll = shelf.scrollWidth - shelf.clientWidth;
      shelf.scrollLeft = Math.min(maxScroll, Math.max(0, shelf.scrollLeft + direction * (firstBook.offsetWidth + gap)));
      updateShelfControls();
    });
  });

  root.addEventListener('click', (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const addButton = target.closest<HTMLButtonElement>('[data-add-book]');
    if (addButton) {
      const book = books.find((item) => item.id === addButton.dataset.addBook);
      if (book) {
        cart = addBook(cart, book);
        updateCart();
      }
      return;
    }

    const removeButton = target.closest<HTMLButtonElement>('[data-remove-book]');
    if (removeButton) {
      cart = removeBook(cart, removeButton.dataset.removeBook ?? '');
      updateCart();
    }
  });

  function updateCart(): void {
    if (!cartItems || !cartEmpty || !cartTotal) {
      return;
    }

    root.querySelectorAll<HTMLButtonElement>('[data-add-book]').forEach((button) => {
      const book = books.find((item) => item.id === button.dataset.addBook);
      const isInCart = cart.some((item) => item.id === button.dataset.addBook);
      button.textContent = isInCart ? 'В корзине' : '＋';
      button.setAttribute('aria-pressed', String(isInCart));
      if (book) {
        button.setAttribute(
          'aria-label',
          isInCart ? `В корзине «${book.title}»` : `Добавить «${book.title}» в корзину`,
        );
      }
    });

    cartItems.innerHTML = cart
      .map(
        (book) => `
          <li class="cart-item">
            <span>${book.title} — ${priceFormatter.format(book.priceCents / 100)}</span>
            <button class="action-button icon-button" type="button" data-remove-book="${book.id}" aria-label="Удалить «${book.title}» из корзины">×</button>
          </li>
        `,
      )
      .join('');
    cartEmpty.hidden = cart.length > 0;
    cartTotal.textContent = priceFormatter.format(
      calculateTotal(cart.map((book) => book.priceCents)) / 100,
    );
  }
}
