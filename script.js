let cardContainer = document.querySelector(".card-container"); // Seleciona o elemento HTML com a classe "card-container" para exibir os cards.
let dados = []; // Inicializa um array vazio que irá armazenar os dados carregados do arquivo JSON.

async function iniciarBusca() { // Define uma função assíncrona para buscar e exibir os dados.
    let resposta = await fetch("data.json"); // Faz uma requisição para buscar o arquivo "data.json". 'await' pausa a execução até a requisição ser completada.
    dados = await resposta.json(); // Converte a resposta da requisição (que está em formato JSON) para um objeto JavaScript.
    renderizarCards(dados); // Chama a função para renderizar/exibir os cards na tela com os dados carregados.

    const inputBusca = document.querySelector("#busca"); // Seleciona o campo de input de busca pelo seu ID "busca".
    inputBusca.addEventListener("input", () => { // Adiciona um "ouvinte" de evento que é acionado toda vez que o usuário digita algo no campo de busca.
        const termoBuscado = inputBusca.value.toLowerCase(); // Pega o valor atual do campo de busca e converte para letras minúsculas.
        const dadosFiltrados = dados.filter(dado => { // Filtra o array 'dados' original para encontrar itens que correspondem ao termo buscado.
            return ( // Retorna verdadeiro se o termo buscado estiver presente no nome ou na descrição.
                dado.nome.toLowerCase().includes(termoBuscado) || // Verifica se o nome (em minúsculas) do item inclui o termo buscado.
                dado.descricao.toLowerCase().includes(termoBuscado) // Verifica se a descrição (em minúsculas) do item inclui o termo buscado.
            );
        });
        renderizarCards(dadosFiltrados); // Renderiza novamente os cards, mas desta vez apenas com os dados que foram filtrados.
    });
}

function renderizarCards(dados) { // Define a função que cria e exibe os cards na página.
    cardContainer.innerHTML = ""; // Limpa completamente o conteúdo do container de cards para evitar duplicatas.
    for (let dado of dados) { // Itera sobre cada item (objeto 'dado') dentro do array 'dados' recebido.
        let article = document.createElement("article"); // Cria um novo elemento HTML <article>.
        article.classList.add("card"); // Adiciona a classe "card" ao elemento <article> para estilização.
        article.innerHTML = ` 
            <h2>${dado.nome}</h2>
            <p>Ano de criação: ${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Leia mais...</a>
        `; // Define o conteúdo HTML interno do card usando os dados do item atual (nome, ano, descrição, link).
        cardContainer.appendChild(article); // Adiciona o novo card criado como um filho do elemento 'cardContainer'.
    }
}