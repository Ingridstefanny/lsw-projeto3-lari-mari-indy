function mostrarMensagem(texto, tipo = "sucesso") {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}


function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.dataset.acao = acao;
    botao.className = classe;
    botao.type = "button";

    return botao;
}


function criarCard(item) {
    const card = document.createElement("article");

    card.className = "card";
    card.dataset.id = item.id;
    card.dataset.categoria = item.categoria;

    card.classList.toggle("card--marcado", item.favorito);

    const nome = document.createElement("h3");
    nome.textContent = item.produto;

    const marca = document.createElement("p");
    marca.textContent = `Marca: ${item.marca}`;

    const informacoes = document.createElement("p");
    informacoes.textContent = `Preço: R$ ${item.preco.toFixed(2)} | Estoque: ${item.estoque}`;

    const categoria = document.createElement("p");
    categoria.textContent = `Categoria: ${item.categoria}`;

    const botaoAlternar = criarBotao(
        item.favorito ? "Desfavoritar" : "Favoritar",
        "alternar",
        "btn-alternar"
    );
    const botaoRemover = criarBotao("Remover", "remover", "btn-remover");

    card.appendChild(nome);
    card.appendChild(marca);
    card.appendChild(informacoes);
    card.appendChild(categoria);
    card.appendChild(botaoAlternar);
    card.appendChild(botaoRemover);

    return card;
}


function renderizar(dados) {
    lista.replaceChildren();

    dados.forEach(function (item) {
        const card = criarCard(item);
        lista.appendChild(card);
    });

    aplicarFiltros();
}


// ===== R06 - Ações nos cards com delegação =====
lista.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return;

    const card = botao.closest(".card");
    if (!card) return;

    const id = Number(card.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "remover") {
        itens = itens.filter((item) => item.id !== id);
    } else if (acao === "alternar") {
        const item = itens.find((item) => item.id === id);
        if (item) {
            item.favorito = !item.favorito;
        }
    } else {
        return;
    }

    salvarItens(itens);
    renderizar(itens);
});