const precoCombustivel = 6.14;
const gastoKmPorLitros = 12;
const distancia = 100;

const LitrosConsumidos = distancia / gastoKmPorLitros;
const valorGasto = 6.14 * LitrosConsumidos;

const nicolasCamisetaPreta = true;
const nicolasCamisetaAzul = false;



console.log('O valor gasto pela distancia de', + distancia + 'km é igual a ', + valorGasto.toFixed(2));