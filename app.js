//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const amigos = []

function adicionarAmigo() {
    let input = document.getElementById("amigo")
    let nome = input.value.trim();
    if (nome === '') {
        alert('Coloque um nome!')
    }

    amigos.push(nome);
    atualizarLista();
    limparCampo();
}

function limparCampo() {
    input = document.getElementById('input');
    input.value = '';
}

function atualizarLista() {
    const lista = document.querySelector('ul');
    lista.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        const item = document.createElement('li');
        item.textContent = amigos[i];
        lista.appendChild(item);
    }

}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um amigo antes de sortear!");
        return;
    }


    const indiceSorteado = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceSorteado];

    const resultadoLista = document.getElementById("resultado");
    resultadoLista.innerHTML = `<li>${amigoSorteado}</li>`;
}