const NUMERO_WHATSAPP = "5579999999999";
const produtos = [
  {
    nome: "MARCENARIA",
    preco: "Realizar um orçamento",
    descricao: "Móveis planejados, armários, portas e projetos sob medida em madeira.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ437UxZo7N_EsCZsleXbAWO_O0qwzILWewE3tllg7T4inaP3Wf6WehDo4p&s=10"
  },
  {
    nome: "PINTURA",
    preco: "Realizar um orçamento",
    descricao: "Serviços de pintura para interiores e exteriores, com materiais de alta qualidade.",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlp7_Ls4ZjQmGziYoEr47IGi1LcvFMVnNedLCevW-0JQ&s=10"
  },
  {
    nome: "CONSTRUÇÃO",
    preco: "Realizar um orçamento",
    descricao: "Serviços de construção civil, incluindo reformas e novos projetos.",
    imagem: "https://marketplace.canva.com/86OdM/MAFWqv86OdM/1/tl/canva-civil-construction-worker-MAFWqv86OdM.jpg"
  },

];
const modal = document.createElement("div");
modal.className = "modal";
modal.setAttribute("role", "dialog");
modal.setAttribute("aria-modal", "true");
modal.hidden = true;

modal.innerHTML = `
  <div class="modal-conteudo">
    <button type="button" class="modal-fechar" aria-label="Fechar">&times;</button>
    <img class="modal-imagem" alt="">
    <h3 class="modal-titulo"></h3>
    <p class="modal-descricao"></p>
    <a class="modal-whatsapp" target="_blank" rel="noopener">Solicitar orçamento no WhatsApp</a>
  </div>
`;
document.body.appendChild(modal);

const modalImagem = modal.querySelector(".modal-imagem");
const modalTitulo = modal.querySelector(".modal-titulo");
const modalDescricao = modal.querySelector(".modal-descricao");
const modalWhatsapp = modal.querySelector(".modal-whatsapp");

// Abre o modal com os dados do serviço clicado
function abrirModal(produto) {
  modalImagem.src = produto.imagem;
  modalImagem.alt = produto.nome;
  modalTitulo.textContent = produto.nome;
  modalDescricao.textContent = produto.descricao;

  const mensagem = "Olá! Gostaria de um orçamento de " + produto.nome;
  modalWhatsapp.href =
    "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensagem);

  modal.hidden = false;
  document.body.style.overflow = "hidden"; // trava a rolagem do fundo
}

function fecharModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

// Fecha ao clicar no X ou fora da caixa
modal.addEventListener("click", function(evento) {
  if (
    evento.target === modal ||
    evento.target.classList.contains("modal-fechar")
  ) {
    fecharModal();
  }
});

// Fecha com a tecla Esc
document.addEventListener("keydown", function(evento) {
  if (evento.key === "Escape" && !modal.hidden) {
    fecharModal();
  }
});

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco;

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    abrirModal(produto);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarProdutos() {
  const lista = document.getElementById(
    "lista-produtos"
  );

  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}

mostrarProdutos();