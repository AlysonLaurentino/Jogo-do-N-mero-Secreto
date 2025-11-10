
let listaDeNumeroSorteado = [];
let numeroLimite = 10;
let numeroAleatorio = gerarNumeroAleatorio();
let tentativa = 1;

// Funçāo que possui parametro e não possui retorno
function exibirTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1','Jogo do Número Secreto');
    exibirTextoNaTela('p','Escolha um número de 1 a 10');
}

exibirMensagemInicial();

// Funçāo que nāo possui parametro e nem retorno
function verificarChute(){
    let chute = document.querySelector('input').value;
        if(chute == numeroAleatorio){
            let palavraTentativa = tentativa > 1 ? 'tetativas' : 'tetativa';
            let mensagemTentativa = `Você descobriu o número secreto com ${tentativa} ${palavraTentativa}`;
            exibirTextoNaTela('h1','Acertou!');
            exibirTextoNaTela('p',mensagemTentativa);
            document.getElementById('reiniciar').removeAttribute('disabled');

        }else{
            if(chute > numeroAleatorio){
                exibirTextoNaTela('p','O número secreto é menor');
            }else{
                exibirTextoNaTela('p','O número secreto é maior');
            }
        }

        tentativa++
        limparCampo();
}

// Funçāo que possui retorno e não possui parametro 
function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quatidadeDeNumeroNaLista = listaDeNumeroSorteado.length;

    if(quatidadeDeNumeroNaLista == numeroLimite){
        quatidadeDeNumeroNaLista = [];
    }

    if(listaDeNumeroSorteado.includes(numeroEscolhido)){
        //recursāo
        return gerarNumeroAleatorio();
    }else{
        listaDeNumeroSorteado.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo(){
    let chute = document.querySelector('input').value = '';
}

function reiniciarJogo(){
    numeroAleatorio = gerarNumeroAleatorio();
    limparCampo();
    tentativa = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}


//alert('Teste');
//prompt como usar
// let p = x > 2 ? t:ts;