//função é um bloco de código que pode ser chamado para ser executado a qualquer momento

function sayMyName(name) {
    console.log('Your name is ' + name);
}

//invoca a função
sayMyName('Nicolas');
sayMyName('Vitor');
sayMyName('João');

function quadrado(valor) {
    return valor * valor;
}

function calcularJuros() {
    console.log('Programa principal')
    calcularJuros();
}
