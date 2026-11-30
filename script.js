
// Seleciona todas as etapas da aventura
const etapas = document.querySelectorAll(".etapa");

// Seleciona todos os botões que possuem data-proximo
const botoes = document.querySelectorAll("[data-proximo]");

// Função para mostrar uma etapa
function mostrarEtapa(id) {

    // Percorre todas as etapas
    etapas.forEach(function(etapa) {

        // Esconde todas as etapas
        etapa.classList.remove("ativa");

        // Mostra somente a etapa escolhida
        if (etapa.id === id) {
            etapa.classList.add("ativa");
        }

    });

}

// Percorre todos os botões
botoes.forEach(function(botao) {

    // Adiciona um evento de clique
    botao.addEventListener("click", function() {

        // Descobre qual será a próxima etapa
        const proximaEtapa = botao.dataset.proximo;

        // Mostra a próxima etapa
        mostrarEtapa(proximaEtapa);

    });

});
