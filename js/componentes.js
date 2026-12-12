
function mostrarMensagem(texto, tipo) {
    const mensagem = document.querySelector("#mensagem");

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

    if (item.disponivel) {
        card.classList.toggle("card--marcado", true);
    }

    const nome = document.createElement("h3");
    nome.textContent = item.nome;

    const descricao = document.createElement("p");
    descricao.textContent = item.descricao;

    const informacoes = document.createElement("p");
    informacoes.textContent = `Preço: R$ ${item.preco.toFixed(2)} | Estoque: ${item.estoque}`;

    const categoria = document.createElement("p");
    categoria.textContent = item.categoria;

    const botaoAlternar = criarBotao("Alternar", "alternar", "btn-alternar");
    const botaoRemover = criarBotao("Remover", "remover", "btn-remover");

    card.appendChild(nome);
    card.appendChild(descricao);
    card.appendChild(informacoes);
    card.appendChild(categoria);
    card.appendChild(botaoAlternar);
    card.appendChild(botaoRemover);

    return card;
}


function renderizar(dados) {
    const lista = document.querySelector("#lista-produto");

    lista.replaceChildren();

    dados.forEach(function(item) {
        const card = criarCard(item);
        lista.appendChild(card);
    });

    aplicarFiltros();
}
