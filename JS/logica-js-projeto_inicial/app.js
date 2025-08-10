//Atividade de conclusao da aula 1 de JS
/*alert('Boas Vindas ao nosso Site');
let nome = 'lua';
let idade = 25;
let numeroVendas = 50;
let saldoDisponivel = 1000;
let mensagemErro = 'Erro, preencha todos os campos';
alert(mensagemErro);
let nome1 = prompt('Digite seu nome: ');
let idade1 = prompt('Digite sua idade: ');
if(idade1 >= 18) alert('Pode tirar habilitacao');
else alert('Menor de idade');*/

//Jogo do Numero Secreto

/*alert('Boas vindas ao Jogo do Mundo Secreto');
let numeroMaximo = 5000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let chute = 0;
let tentativas = 1;
while (chute != numeroSecreto){
    chute = prompt('Chute um número entre 1 e ' + numeroMaximo +': ');
    console.log('valor do chute: ' + chute);
    if (chute > numeroSecreto) {
        alert('O numero secreto é menor que o seu chute.');
        console.log('O valor do numero secreto era: '+ numeroSecreto);
    } else if (chute < numeroSecreto) {
        alert('O numero secreto é maior que o seu chute.');
        console.log('O valor do numero secreto era: '+ numeroSecreto);
    }
    tentativas++;
}

alert(`Muito bem, voce acertou o numero secreto ${numeroSecreto} e voce precisou apenas de ${tentativas} tentativas`);
console.log(numeroSecreto);*/

//Atividade de conclusao da aula 2 de JS
//1
/*let diaSemana = prompt('Bom dia, que dia da semana eh hoje?');
if(diaSemana == 'sabado' || diaSemana == 'domingo'){
    alert('Bom fim de semana!');
} else alert('Trabaia ne');*/

//2
/*let numero = prompt('Digite um numero qualquer: ');
if(numero > 0) alert('O seu numero eh um numero positivo');
else if(numero < 0) alert('O seu numero eh um numero negativo');
else alert('O seu numero eh zero');*/

//3
/*let pontuacao = 0;
while(pontuacao < 100){
    pontuacao = prompt('Digite um valor entre 0 e 200');
    if(pontuacao < 100) alert('Voce perdeu! Tente novamente');
}
alert('Parabens, voce venceu!');*/

//4
/*let saldo = prompt('Digite um valor para o saldo de sua conta: ');
alert('O saldo da sua conta eh de R$'+ saldo + ',00');*/

//5
/*let nome = prompt('Digite o seu nome: ');
alert('Bom dia ' + nome);*/

//Atividade de conclusao da aula 3 de JS

//1
/*let contador = 0;
while(contador < 10){
    contador++;
    alert(contador);
}

//2
let contador1 = 10;
while(contador1 >= 0){
    alert(contador1);
    contador1--;
}

//3
let contador2 = prompt('Digite um numero para que seja feita uma contagem regressiva: ');
while(contador2 >= 0){
    alert(contador2);
    contador2--;
}

//4 
let numero = prompt('Digite um numero positivo para que seja feita uma contagem progressiva: ');
let contador3 = 0;
while(contador3 <= numero){
    alert(contador3);
    contador3++;
}*/

//Atividades de conclusao da aula 4 de JS

//1
/*console.log('Boas Vindas');

//2
let nome = 'Fernando';
console.log('Ola, ' + nome);

//3
let nome1 = 'Fernando';
alert('Ola, '+ nome1);

//4
let programacao = prompt('Qual a linguagem de programcao que voce mais gosta? ');
console.log(''+ programacao);

//5
let valor1 = parseInt(Math.random() * 10 + 1);
let valor2 = parseInt(Math.random() * 10 + 1);
let soma = valor1 + valor2;
console.log('A soma do valor1, ' + valor1 + ', mais o valor2, '+ valor2 + ', e igual a: ' + soma);

//6
let valor3 = parseInt(Math.random() * 10 + 1);
let valor4 = parseInt(Math.random() * 10 + 1);
let subtracao = valor3 - valor4;
if (subtracao < 0) subtracao = subtracao * -1;
console.log('A diferenca entre o valor3 '+ valor3 + ' e o valor4 '+valor4 + ' eh de: ' + subtracao);

//7
let idade = prompt('Digite a sua idade: ');
if(idade >= 18) console.log('O ususario eh maior de idade');
else console.log('O ususario eh menor de idade');

//8
let numero = prompt('Digite um numero: ');
if(numero > 0) alert('O numero digitado eh positivo');
else if(numero < 0) alert('O numero digitado eh negativo');
else alert('O numero digitado eh igual a zero');

//9
let i = 0;
while(i < 10){
    console.log(''+ (i + 1));
    i++;
}*/

//10
/*let nota;
do {
    nota = prompt('Digite um valor de 0 a 10 para uma nota recebida: ');
    if(nota >= 7 && nota <= 10) {
        console.log('Aprovado');
        break;
    }
    else if (nota < 7 && nota >= 0) {
        console.log('Reprovado');
        break;
    }
    console.log('Valor invalido! Digite novamente');
} while(nota < 0 || nota > 10);
//11
let numeroAleatorio = Math.random();
console.log(numeroAleatorio);

//12
let numeroAleatorio2 = parseInt(Math.random() * 10 + 1);
console.log(''+ numeroAleatorio2);

//13
let numeroAleatorio3 = parseInt(Math.random() * 1000 + 1);
console.log(''+ numeroAleatorio3);*/