import { Card } from './Card.js';

export function ListCards(produtos) {
  const cardsHtml = produtos.map(produto => Card(produto)).join('');

  return `
    <main>
      <section class="card-container">
        ${cardsHtml}
      </section>
    </main>
  `;
}