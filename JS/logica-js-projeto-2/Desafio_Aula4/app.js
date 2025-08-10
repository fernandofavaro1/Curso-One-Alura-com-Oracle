let listaGenerica = [];
let listaLinguagemPorgramacao = ['JS', 'C', 'C++', 'Kotlin', 'Python'];
let listaNomes = ['Charles do Bronx', 'Wililson' , 'Waleska'];

function insereFimProgramacao(elemento){
    listaLinguagemPorgramacao.push(elemento);
}

insereFimProgramacao('Java');
insereFimProgramacao('Ruby');
insereFimProgramacao('GOLang');

for (i = 0; i < listaNomes.length; i++){
    console.log(listaNomes[i]);
}