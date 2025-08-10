let listaNumerosSorteados = [];
let limiteMAX = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 0;
mensagemInicial();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function mensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do Numero Secreto');
    exibirTextoNaTela('p', 'Selecione um numero entre 1 e 10');
}


function verificarChute(){
    console.log('Botao foi clicado!');
    console.log(numeroSecreto);
    let chute = parseInt(document.querySelector('input').value);
    console.log(chute == numeroSecreto);
    tentativas++;
    if (chute < 1 || chute > 10) {
        console.log('O valor inserido foi invalido');
        exibirTextoNaTela('h1', 'O valor inserido foi invalido, digite novamente');
        limparCampo();
        return 0;
    }
    if (chute == numeroSecreto){
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        exibirTextoNaTela('h1', 'Parabens, voce acertou o numero secreto com '+ tentativas + ' ' + palavraTentativas + '!');
        exibirTextoNaTela('p', 'Deseja jogar novamente?');
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        exibirTextoNaTela('h1', 'Voce Errouuuuuu!');
        limparCampo();
        if (chute > numeroSecreto) exibirTextoNaTela('p', 'O numero secreto e menor que o seu chute!');
        else exibirTextoNaTela('p', 'O numero secreto e maior que o seu chute!');
    }
}

function novoJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    console.log('O novo numero secreto eh: '+ numeroSecreto);
    mensagemInicial();
    limparCampo();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    tentativas = 0;
}

function limparCampo(){
    document.querySelector('input').value = '';
}

function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * 10 + 1);
    let quantidadeNumerosLista = listaNumerosSorteados.length;
    if (quantidadeNumerosLista == limiteMAX) {listaNumerosSorteados = []};
    if (listaNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        listaNumerosSorteados.push(numeroEscolhido);
        console.log(listaNumerosSorteados);
        return numeroEscolhido;
    }
}