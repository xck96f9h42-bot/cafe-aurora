// BOTÃO MENU
console.log("JS carregou")
// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navList = document.querySelector(".nav-list");

menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
});



// SCROLL SUAVE PARA O CARDÁPIO
const btnCardapio = document.getElementById("btn-cardapio");
const sectionMenu = document.getElementById("menu");

btnCardapio.addEventListener("click", () => {
    sectionMenu.scrollIntoView({
        behavior: "smooth"
    });
});


// BOTÃO PEDIR

document.addEventListener("DOMContentLoaded", () => {
  const botoesPedir = document.querySelectorAll(".btn-pedir");
    console.log("botoespedir")
  botoesPedir.forEach(botao => {
    botao.addEventListener("click", () => {

      const selecionado = botao.classList.contains("selecionado");

      if (selecionado) {
        botao.classList.remove("selecionado");
        botao.textContent = "Pedir";
      } else {
        botao.classList.add("selecionado");
        botao.textContent = "Pedido realizado ☕";
      }

    });
  });
});


//2. Seletores
  

  let itensCarrinho = [];
const botoesPedir = document.querySelectorAll(".btn-pedir");
const carrinhoEl = document.getElementById("carrinho");
const listaCarrinho = document.getElementById("lista-carrinho");
const totalEl = document.getElementById("total");

  botoesPedir.forEach(botao => {
  botao.addEventListener("click", () => {
    const nome = botao.dataset.nome;
    const preco = Number(botao.dataset.preco);

    adicionarItemAoCarrinho(nome, preco);
    atualizarCarrinho();
  });
});



// Funções
function adicionarItemAoCarrinho(nome, preco) {
  const itemExistente = itensCarrinho.find(
    item => item.nome === nome
  );

  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    itensCarrinho.push({
      nome,
      preco,
      quantidade: 1
    });
  }
}

function atualizarCarrinho() {
  carrinhoEl.classList.remove("hidden");
  listaCarrinho.innerHTML = "";

  let total = 0;

  itensCarrinho.forEach(item => {
    const li = document.createElement("li");

    li.className = "item-carrinho";

    li.innerHTML = `
  <span class="nome-item">${item.nome}</span>

  <div class="controle-quantidade">
    <button class="btn-menos" data-nome="${item.nome}">−</button>
    <span class="qtd-item">${item.quantidade}</span>
    <button class="btn-mais" data-nome="${item.nome}">+</button>
  </div>

  <span class="preco-item">R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
`;

    const btnMais = li.querySelector(".btn-mais");
    const btnMenos = li.querySelector(".btn-menos");

    btnMais.addEventListener("click", () => {
      aumentarQuantidade(item.nome);
    });

    btnMenos.addEventListener("click", () => {
      diminuirQuantidade(item.nome);
    });

    listaCarrinho.appendChild(li);
    total += item.preco * item.quantidade;
  });

  totalEl.innerText = total.toFixed(2);
}

    document.querySelectorAll(".btn-mais").forEach(botao => {
      botao.addEventListener("click", () => {
        const nome = botao.dataset.nome;
        aumentarQuantidade(nome);
      });
    });

    document.querySelectorAll(".btn-menos").forEach(botao => {
      botao.addEventListener("click", () => {
        const nome = botao.dataset.nome;
        diminuirQuantidade(nome);
      });
    });


function aumentarQuantidade(nome) {
  const item = itensCarrinho.find(item => item.nome == nome);
  if (item) {
    item.quantidade++;
    atualizarCarrinho();
  } 
}

function diminuirQuantidade(nome) {
  const itemIndex = itensCarrinho.findIndex(item => item.nome == nome);

  if (itemIndex !== -1) {
    itensCarrinho[itemIndex].quantidade--;

    if (itensCarrinho[itemIndex].quantidade === 0) {
      itensCarrinho.splice(itemIndex, 1);
    }

    atualizarCarrinho();
  } 
}

const botaoCarrinho = document.getElementById("btn-carrinho");

if (botaoCarrinho) {
  botaoCarrinho.addEventListener("click", () => {
    carrinhoEl.classList.remove("hidden");
  });
}

const botaoFechar = document.getElementById("fechar-carrinho");

botaoFechar.addEventListener("click", () => {
  carrinhoEl.classList.add("hidden");
});
