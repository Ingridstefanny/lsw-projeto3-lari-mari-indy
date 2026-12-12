// ===== Mostrar / esconder o formulário =====
btnCadastrar.addEventListener("click", () => {
    formulario.classList.toggle("ativo");
});

// ===== R04 - Cadastro pelo formulário =====
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const produto = formulario.elements.produto.value.trim();
    const marca = formulario.elements.marca.value.trim();
    const preco = Number(formulario.elements.preco.value.trim());
    const estoque = Number(formulario.elements.estoque.value.trim());
    const categoria = formulario.elements.categoria.value;

    if (produto === "" || marca === "") {
        mostrarMensagem("Preencha o nome do produto e a marca.", "erro");
        return;
    }

    if (categoria === "") {
        mostrarMensagem("Selecione uma categoria.", "erro");
        return;
    }

    const novoItem = {
        id: Date.now(),
        produto: produto,
        marca: marca,
        preco: preco,
        estoque: estoque,
        categoria: categoria,
        favorito: false
    };

    itens.push(novoItem);
    salvarItens(itens);
    renderizar(itens);
    formulario.reset();
    mostrarMensagem(`Produto "${produto}" cadastrado com sucesso!`, "sucesso");
});

// ===== R05 - Busca, filtro e contador =====
function aplicarFiltros() {
    const termo = campoBusca.value.trim().toLowerCase();
    const categoria = filtro.value;
    let visiveis = 0;

    document.querySelectorAll(".card").forEach((card) => {
        const titulo = card.querySelector("h3").textContent.toLowerCase();
        const bateTermo = titulo.includes(termo);
        const bateCategoria = categoria === "todos" || categoria === card.dataset.categoria;
        const mostrar = bateTermo && bateCategoria;

        card.classList.toggle("oculto", !mostrar);
        if (mostrar) visiveis++;
    });

    contador.textContent = visiveis === 1
        ? "1 produto encontrado"
        : `${visiveis} produtos encontrados`;
}

campoBusca.addEventListener("input", aplicarFiltros);
filtro.addEventListener("change", aplicarFiltros);

function iniciar() {
    aplicarPreferencias();
    itens = carregarItens() || ITENS_INICIAIS;
    renderizar(itens);
    darBoasVindas();
}

iniciar();