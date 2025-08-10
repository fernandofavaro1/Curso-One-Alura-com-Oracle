function helloWorld(){
    console.log('Ola mundo');
}

function boasVindas(nome){
    console.log('Ola, '+ nome + '!');
}

function dobro(numero){
    return numero * 2;
}

function media(n1, n2, n3){
    return (n1 + n2 + n3) / 3;
}

function maiorNumero(n1, n2){
    if(n1 > n2) return n1;
    else if (n2 > n1) return n2;
    else return 'Os numeros sao iguais';
}

function numeroQuadrado(numero){
    return Math.pow(numero, 2);
}