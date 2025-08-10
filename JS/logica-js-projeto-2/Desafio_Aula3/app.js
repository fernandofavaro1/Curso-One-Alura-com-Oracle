function imc(altura, peso){
    return peso / Math.pow(altura, 2);
}

function fatorial(numero){
    if (numero < 0) return 'Erro';
    else if (numero == 0) return 1;
    else return numero * fatorial(numero - 1);
}

function conversao(valor){
    return valor * 4.8;
}

function medidasRetangulo(altura, largura){
    let perimetro = altura *2 + largura * 2;
    let area = altura * largura;
    return 'Perimetro: ' + perimetro + ' e Area: ' + area;
}

function medidasCirculo(raio){
    let perimetro = 2 * 3.14 * raio;
    let area = 3.14 * Math.pow(raio, 2);
    return 'Perimetro: ' + perimetro + ' e Area: ' + area;
}

function tabuadaNumero(numero){
    for (i = 1; i <= 10; i++){
        console.log(numero * i);
    }
}
