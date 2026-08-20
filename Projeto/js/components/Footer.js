export function Footer(produtos) {
  const valorTotal = produtos.reduce((acumulador, produto) => acumulador + produto.preco, 0);

  return `
    <footer>
      <p>Valor total do catálogo: <strong>R$ ${valorTotal.toFixed(2).replace('.', ',')}</strong></p>
    </footer>
  `;
}