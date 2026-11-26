let precio = "208";

console.log("Precio original:", precio);
console.log("Tipo original:", typeof precio);

let precioNumero = Number(precio);

console.log("Precio convertido:", precioNumero);
console.log("Tipo convertido:", typeof precioNumero);

let resultado = precioNumero + 167;

console.log("Resultado de la suma:", resultado);

let resultadoTexto = String(resultado);

console.log("Resultado como texto:", resultadoTexto);
console.log("Tipo final:", typeof resultadoTexto);

let mensaje = resultadoTexto + " pesos colombianos";

console.log("Mensaje final:", mensaje);