export function Card(produto) {
  return `
    <div class="card">
      <h3>${produto.nome}</h3>
      <p class="price">R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
    </div>
  `;
}