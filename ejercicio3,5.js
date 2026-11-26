let csv = "manzana,pera,u va,mango,banano";

let frutas = csv.split(",");

console.log(frutas.length);

let resultado = frutas.join("-");

console.log(resultado);