let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do Desafio';

function botaoConsole(){
    console.log('O botao foi clicado');
}

function botaoAlerta(){
    alert('Eu amo JS');
}

function botaoPrompt(){
    let cidade = prompt('Digite o nome de uma cidade do Brasil: ');
    alert('Estive em '+ cidade + ' e lembrei em voce');
}

function botaoSoma(){
    let n1 = prompt('Digite o primeiro numero inteiro para que seja realizado a soma: ');
    let n2 = prompt('Digite o segundo numero inteiro para que seja realizado a soma: ');
    let resultado = parseInt(n1) + parseInt(n2);
    alert('O resultado da soma é: '+ resultado);
}