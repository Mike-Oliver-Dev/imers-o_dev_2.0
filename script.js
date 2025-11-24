const cardContainer = document.querySelector(".card-container");
const caixaBusca = document.querySelector("#caixa-busca");
let dados = [];

// Função principal que agora filtra os dados já carregados
async function iniciarbusca() {
    const termoBusca = caixaBusca.value.toLowerCase();

    if (termoBusca.trim() === "") {
        renderizarCards(dados); // Se a busca estiver vazia, mostra todos os cards
        return;
    }

    const dadosFiltrados = dados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa o container antes de renderizar novos cards

    for (let dado of dados) {
        let article = document.createElement("article");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao} <a href="${dado.link}" target="_blank">saiba mais</a>.</p>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados do JSON e renderiza os cards iniciais quando a página é carregada
async function carregarDadosIniciais() {
    const resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

document.addEventListener("DOMContentLoaded", carregarDadosIniciais);
