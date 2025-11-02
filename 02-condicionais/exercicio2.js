const numeroPar = 10;
const eNumeroPar = (numeroPar % 2);
console.log(eNumeroPar);

if (numeroPar === 0) {
    console.log('Número é invalido');
}

if (eNumeroPar) {
    console.log('O número', + numeroPar + ' é par pos o resto da divisão é ', + eNumeroPar);
}
else {
    console.log('O número', + numeroPar + ' é impar pos o resto da divisão é', + eNumeroPar); 
}