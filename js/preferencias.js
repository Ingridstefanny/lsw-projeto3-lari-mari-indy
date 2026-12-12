// ===== R08 - Restaurar tema e filtros ao abrir a página =====
function aplicarPreferencias() {
    if (localStorage.getItem("tema") === "escuro") {
        document.body.classList.add("tema-escuro");
    }

    if (campoBusca) {
        campoBusca.value = sessionStorage.getItem("termoBusca") || "";
    }

    if (filtro) {
        filtro.value = sessionStorage.getItem("filtroAtual") || "todos";
    }
}


if (btnTema) {
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("tema-escuro");
        const escuro = document.body.classList.contains("tema-escuro");
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
        mostrarMensagem(escuro ? "Tema escuro ativado." : "Tema claro ativado.", "sucesso");
    });
}

if (campoBusca) {
    campoBusca.addEventListener("input", () => {
        sessionStorage.setItem("termoBusca", campoBusca.value);
    });
}

if (filtro) {
    filtro.addEventListener("change", () => {
        sessionStorage.setItem("filtroAtual", filtro.value);
    });
}


function darBoasVindas() {
    const ultimaVisita = lerCookie("ultimaVisita");

    if (ultimaVisita) {
        const data = new Date(Number(ultimaVisita)).toLocaleDateString("pt-BR");
        mostrarMensagem(`Bem-vindo(a) de volta! Última visita: ${data}.`, "sucesso");
    } else {
        mostrarMensagem("Bem-vindo(a) ao estoque da Limake Store!", "sucesso");
    }

    gravarCookie("ultimaVisita", Date.now(), 30);
}