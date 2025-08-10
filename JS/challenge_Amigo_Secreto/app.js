//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let listaNomes = [];

function adicionarAmigo(){
    let nome = document.querySelector('input').value;
    if (nome == "") return alert('Digite um nome valido!');
    else {
        listaNomes.push(nome);
        console.log('Nome adicionado');
        document.querySelector('input').value = '';
        mostrarLista();
    }
}

function sortearAmigo(){
    let sorteado = listaNomes[Math.floor(Math.random() * listaNomes.length)];
    console.log('Nome sorteado foi: ' + sorteado);
    let campo = document.querySelector('h2');
    campo.innerHTML = 'O sorteado foi: ' + sorteado + '!';
}

function mostrarLista(){
    let li = document.getElementById('listaAmigos');
    li.innerHTML = '';

    for(let i = 0; i < listaNomes.length; i++){
        let item = document.createElement('li');
        item.textContent = listaNomes[i];
        li.appendChild(item);
    }
}