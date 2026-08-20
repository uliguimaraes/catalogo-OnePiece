import { produtos } from './data.js';
import { Header } from './components/Header.js';
import { ListCards } from './components/ListCards.js';
import { Footer } from './components/Footer.js';

const app = document.getElementById('app');

// Função responsável por atualizar a tela
function renderizar(listaProdutos) {
  app.innerHTML = `
    ${Header()}
    ${ListCards(listaProdutos)}
    ${Footer(listaProdutos)}
  `;

  // Reconecta os eventos dos botões após injetar o HTML
  registrarEventos();
}

function registrarEventos() {
  const btnTodos = document.getElementById('btn-todos');
  const btnCaros = document.getElementById('btn-caros');

  btnTodos.addEventListener('click', () => {
    renderizar(produtos);
  });

  btnCaros.addEventListener('click', () => {
    // Aplica o método filter() para obter apenas itens acima de R$ 200,00
    const produtosCaros = produtos.filter(produto => produto.preco > 200);
    renderizar(produtosCaros);
  });
}

// Inicializa a aplicação exibindo todos os produtos
renderizar(produtos);