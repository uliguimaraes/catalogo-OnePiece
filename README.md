<div align="center">

# 🏴‍☠️ One Piece Store — Catálogo de Produtos

> **TDE 04**: Página de Produtos com Componentização e Manipulação de Arrays em Vanilla JS

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![Status](https://img.shields.io/badge/Status-Concluído-brightgreen?style=for-the-badge)]()

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-estrutura">Estrutura</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-como-executar">Como Executar</a>
</p>

</div>

---

## 📌 Sobre o Projeto

Este projeto consiste em uma aplicação web funcional que simula um e-commerce de itens do universo de **One Piece**. O objetivo principal é demonstrar a aplicação prática de **Arquitetura de Módulos (ES6)** em JavaScript puro, separando responsabilidades através de componentes funcionais e manipulando dados com métodos de Array.

---

## 🛠️ Tecnologias

- **HTML5**: Semântica e estrutura base.
- **CSS3**: Estilização responsiva com CSS Grid e Flexbox.
- **JavaScript (Vanilla / ES6+)**:
  - `Import / Export` (Módulos JS)
  - `Template Literals` para renderização de componentes
  - Métodos funcionais de Array: `.map()`, `.reduce()` e `.filter()`

---

## 📂 Estrutura do Projeto

```text
projeto/
 ├── index.html            # Estrutura principal com container de injeção
 ├── css/
 │    └── style.css        # Estilos globais e componentes
 └── js/
      ├── main.js          # Cérebro da aplicação e controle de estado
      ├── data.js          # Base de dados em JSON/Array de objetos
      └── components/
           ├── Header.js   # Cabeçalho e botões de navegação/filtro
           ├── Footer.js   # Rodapé com cálculo dinâmico via reduce()
           ├── Card.js     # Componente atômico para produto individual
           └── ListCards.js# Renderizador da lista de produtos via map()
