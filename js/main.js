/* Rendu des fiches + liens affiliés + divulgation — Christmas Book */

function amazonLink(keywords) {
  return (
    AFFILIATE_CONFIG.amazonBase +
    encodeURIComponent(keywords) +
    "&tag=" +
    encodeURIComponent(AFFILIATE_CONFIG.amazonTag)
  );
}

function stars(rating) {
  return "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
}

function bookCover(book) {
  if (book.image) {
    return `<img class="book-cover" src="${book.image}" alt="Couverture : ${book.title}" loading="lazy" referrerpolicy="no-referrer">`;
  }
  return `<div class="book-cover book-cover-placeholder" aria-hidden="true">📖</div>`;
}

function bookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";
  card.innerHTML = `
    <div class="book-card-header">
      ${bookCover(book)}
      <div>
        <p class="book-category">${book.category}</p>
        <h3>${book.title}</h3>
        <p class="book-author">de ${book.author}</p>
      </div>
    </div>
    <p class="book-rating" aria-label="note ${book.rating} sur 5">${stars(book.rating)}</p>

    <p class="book-summary">${book.summary}</p>
    <p class="book-price">${book.price}</p>
    <a class="btn" href="${amazonLink(book.keywords)}" target="_blank" rel="sponsored nofollow noopener">Voir sur Amazon</a>
  `;
  const cover = card.querySelector("img.book-cover");
  if (cover) {
    cover.addEventListener("error", () => {
      const placeholder = document.createElement("div");
      placeholder.className = "book-cover book-cover-placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = "📖";
      cover.replaceWith(placeholder);
    });
  }
  return card;
}

function renderBooks() {
  const grid = document.getElementById("books-grid");
  if (!grid) return;
  BOOKS.forEach((book) => grid.appendChild(bookCard(book)));
}

function renderDisclosure() {
  document.querySelectorAll(".affiliate-disclosure").forEach((el) => {
    el.textContent = AFFILIATE_CONFIG.disclosureText;
  });
}

function renderCountdown() {
  const el = document.getElementById("countdown");
  if (!el) return;
  const now = new Date();
  let year = now.getFullYear();
  let christmas = new Date(year, 11, 25);
  if (now > christmas) christmas = new Date(year + 1, 11, 25);
  const days = Math.ceil((christmas - now) / 86400000);
  el.textContent = days <= 0 ? "Joyeux Noël !" : `J-${days} avant Noël 🎄`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderBooks();
  renderDisclosure();
  renderCountdown();
});
