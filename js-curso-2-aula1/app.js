let = listaSorteio = [];
let numeroLimite = 10
let numero = gerarNumero();
let = tentativas = 1;


function textoTela(tag, texto) {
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

function exibirMensagem() {
    textoTela("h1", "numero secreto");
    textoTela("p", "escolha o numero");
}

exibirMensagem();

function verificarChute() {
    let chute = document.querySelector("input").value;
    
    if (chute == numero) {
        textoTela("h1", "acertou");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `voce descobriu com ${tentativas} ${palavraTentativa}`;
        textoTela("p", mensagemTentativas);
         document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numero) {
            textoTela("p", "o numero eh menor");
        } else {
            textoTela("p", "o numero eh maior");
        }
            tentativas++;
            limparCampo()

    }
        
    
}

//Código omitido
function gerarNumero() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeNumero = listaSorteio.length;

    if (quantidadeNumero == 3) {
        listaSorteio = [];
    }
    if (listaSorteio.includes(numeroEscolhido)) {
        return gerarNumero();
    } else {
        listaSorteio.push(numeroEscolhido);
        console.log(listaSorteio)
        return numeroEscolhido;
    }
}
//Código omitido

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numero = gerarNumero();
    limparCampo();
    tentativas = 1;
    exibirMensagem();
    document.getElementById("reiniciar").setAttribute("disabled", true)
}