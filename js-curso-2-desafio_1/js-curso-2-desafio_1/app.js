let games = document.querySelector('h1')
games.innerHTML = 'Hora do Desafio'

function aA() {
    console.log("o botao foi clicado");
    
}

function bB() {
    alert("Eu amo JS")
}

function cC() {
   let jogos = prompt("nome de uma cidade do brasil?")
    alert(`estive em ${jogos} e lembrei de voce`)
}
function dD() {
    let num1 = parseInt(prompt("fala um numero"))
    let num2 = parseInt(prompt("fala outro numero"))
    let resultado = num1 + num2
    alert(`o resultado eh ${resultado}`)
}