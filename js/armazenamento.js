// ===== R07 - localStorage, JSON e try/catch =====
function salvarItens(itens) {
    try {
        localStorage.setItem("itens", JSON.stringify(itens));
    } catch (erro) {
        mostrarMensagem("Não foi possível salvar os produtos no navegador.", "erro");
    }
}

function carregarItens() {
    try {
        const dados = localStorage.getItem("itens");
        return dados ? JSON.parse(dados) : null;
    } catch (erro) {
        return null;
    }
}

// ===== R08 - Funções auxiliares de Cookie =====
function lerCookie(nome) {
    const par = document.cookie
        .split("; ")
        .find((item) => item.startsWith(`${nome}=`));

    return par ? par.split("=")[1] : null;
}

function gravarCookie(nome, valor, dias) {
    const segundos = dias * 24 * 60 * 60;
    document.cookie = `${nome}=${valor}; max-age=${segundos}; path=/`;
}