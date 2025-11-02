const precoGasolina = 6.14;
const precoEtanol = 7.16;
const gastoKmPorLitros = 10;
const distancia = 100;
const tipoCombustivel = 'Gasolina';

const LitrosConsumidos = distancia / gastoKmPorLitros;
const valorGasto = precoGasolina * LitrosConsumidos;

if (tipoCombustivel === 'Etanol') {
    const Etanol = LitrosConsumidos * precoEtanol
    console.log('O gasto de Etanol foi de ' + Etanol);
}

else {
    const gasolinaGasta = LitrosConsumidos * precoGasolina
    console.log('O gasto de Etanol foi de ' + gasolinaGasta);
}